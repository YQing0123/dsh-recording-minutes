/** Silero VAD segmentation + SenseVoice recognition, shared by the live engine and offline tests. */
import { loadPackage } from './deps.js'
import { asrFiles } from './asr-models.js'

const SAMPLE_RATE = 16000
const FRAME = 512
/** Audio kept before VAD reports speech, so a streaming preview starts at the onset. */
const PREROLL_SAMPLES = Math.round(0.45 * SAMPLE_RATE)
const HISTORY_FRAMES = 1 + Math.ceil(PREROLL_SAMPLES / FRAME)

/** Same X-ASR configuration and streaming path in the worker and benchmark. */
export function createStreamingRecognizer({ models, modelId, threads = 2 }) {
  const files = asrFiles(models, modelId)
  if (!files) throw new Error('无法定位流式识别模型')
  return new (loadPackage('sherpa-onnx-node').OnlineRecognizer)({
    featConfig: { sampleRate: SAMPLE_RATE, featureDim: 80 },
    modelConfig: {
      transducer: { encoder: files.encoder, decoder: files.decoder, joiner: files.joiner },
      tokens: files.tokens,
      numThreads: Number(threads) || 2,
      provider: 'cpu',
      debug: 0,
    },
    decodingMethod: 'greedy_search',
    maxActivePaths: 4,
    // Only VAD closes a segment. Independent endpointing would split captions.
    enableEndpoint: 0,
  })
}

export function decodeStreamChunk(rec, stream, samples) {
  stream.acceptWaveform({ samples, sampleRate: SAMPLE_RATE })
  // The result can only change on decode. Most incoming 100 ms chunks are
  // shorter than the 480/960 ms decoding stride: avoid a native JSON roundtrip.
  if (!rec.isReady(stream)) return null
  do {
    rec.decode(stream)
  } while (rec.isReady(stream))
  return String(rec.getResult(stream).text ?? '').trim()
}

/** @param {{models: string, threads?: number, language?: string, maxSegmentSeconds?: number}} options */
export function createRecognizer({ models, threads = 4, language = 'auto' }) {
  const config = {
    featConfig: { sampleRate: SAMPLE_RATE, featureDim: 80 },
    modelConfig: {
      senseVoice: { model: `${models}/sensevoice/model.int8.onnx`, language, useInverseTextNormalization: 1 },
      tokens: `${models}/sensevoice/tokens.txt`,
      numThreads: threads,
      provider: 'cpu',
      debug: 0,
    },
  }
  const recognizer = new (loadPackage('sherpa-onnx-node').OfflineRecognizer)(config)
  return {
    /** @param {Float32Array} samples @param {string} [lang] */
    transcribe(samples, lang = language) {
      if (lang !== config.modelConfig.senseVoice.language) {
        config.modelConfig.senseVoice.language = lang
        recognizer.setConfig(config)
      }
      const stream = recognizer.createStream()
      stream.acceptWaveform({ sampleRate: SAMPLE_RATE, samples })
      recognizer.decode(stream)
      const result = recognizer.getResult(stream)
      return { text: (result.text ?? '').trim(), lang: result.lang ?? null, raw: result }
    },
  }
}

/** Reported once if the installed sherpa build does not expose the segment origin. */
let warnedMissingOrigin = false

/**
 * Timestamp a segment from its own position in the stream.
 *
 * A closed segment carries the absolute sample index its audio begins at, and
 * its samples begin exactly there. Deriving the time from how much audio has
 * been fed instead is wrong in two different ways at once, because the detector
 * emits a segment later than the audio it holds: a segment closed by silence is
 * only released once `minSilenceDuration` more audio has passed, while one
 * closed by the duration cap is released immediately. Measured on this build,
 * those two cases drift by different amounts (0.45 s and 0.10 s), so no fixed
 * correction covers both — anchoring on the segment's own origin does, whatever
 * the detector's thresholds are set to.
 *
 * The origin is trusted only when it is a position the stream can actually have
 * reached. A binding that reports a placeholder would otherwise stamp every
 * caption at the same instant, which is worse than the drift being replaced.
 *
 * The origin only has to be a position inside the stream, not one with room for
 * the whole segment: the flush pads the last frame with zeros, so a segment that
 * closes mid-speech is handed samples past the end of the recording. Those are
 * dropped rather than allowed to stamp a window that holds no audio.
 *
 * @param {{start?: number, samples: Float32Array}} segment
 * @param {number} fed samples accepted so far
 * @param {number} previousEnd end of the last segment handed out
 * @returns {{samples: Float32Array, t0: number, t1: number}}
 */
function stampSegment(segment, fed, previousEnd) {
  const samples = segment.samples
  const origin = Number(segment.start)
  const plausible = Number.isFinite(origin) && origin >= previousEnd && origin <= fed
  let from
  let kept = samples
  if (plausible) {
    from = origin
    const real = Math.max(0, Math.min(samples.length, fed - origin))
    if (real < samples.length) kept = samples.subarray(0, real)
  } else {
    // Without a usable origin the only anchor left is the end of the stream,
    // which leaves every silence-closed caption late by that wait. Stay usable,
    // but make the degradation visible instead of silently drifting the timeline.
    if (!warnedMissingOrigin) {
      warnedMissingOrigin = true
      console.warn(
        '[asr] speech segment origin is missing or implausible; caption times will drift late by the VAD silence tail',
      )
    }
    from = Math.max(0, fed - samples.length)
  }
  const t0 = from / SAMPLE_RATE
  return { samples: kept, t0, t1: (from + kept.length) / SAMPLE_RATE }
}

/**
 * Feed arbitrary PCM chunks; emit closed speech segments.
 * @param {{models: string, maxSegmentSeconds?: number, minSilenceSeconds?: number, threshold?: number, minSpeechSeconds?: number}} options
 */
export function createSegmenter({ models, maxSegmentSeconds = 12, minSilenceSeconds = 0.45, threshold = 0.5, minSpeechSeconds = 0.25 }) {
  const vad = new (loadPackage('sherpa-onnx-node').Vad)(
    {
      sileroVad: {
        model: `${models}/vad/silero_vad.onnx`,
        threshold,
        minSilenceDuration: minSilenceSeconds,
        minSpeechDuration: minSpeechSeconds,
        maxSpeechDuration: maxSegmentSeconds,
        windowSize: FRAME,
      },
      sampleRate: SAMPLE_RATE,
      numThreads: 1,
      provider: 'cpu',
      debug: 0,
    },
    maxSegmentSeconds + minSilenceSeconds + 2,
  )
  return createSegmenterFromVad(vad)
}

/** Keep frame accounting independent from the native model and testable offline. */
export function createSegmenterFromVad(vad) {
  let fed = 0
  let emitted = 0
  let pending = new Float32Array(0)
  // A preview is the speech buffer VAD is currently holding. It is separate
  // from `pending` (which is only a partial VAD frame): the preview is decoded
  // by the runtime while the utterance is still open, then discarded when the
  // authoritative closed segment is handed out.
  let active = null
  // Keep at most 16 immutable frame references instead of copying 450 ms of
  // pre-roll twice per 32 ms frame, even while the speaker is silent.
  const history = []

  function startPreview() {
    const oldest = fed - history.length * FRAME
    const start = Math.max(oldest, emitted, fed - FRAME - PREROLL_SAMPLES)
    if (start >= fed) return null
    const skip = start - oldest
    const chunks = history.slice(Math.floor(skip / FRAME))
    chunks[0] = chunks[0].subarray(skip % FRAME)
    return { start, chunks }
  }

  /** Hand out the front segment, remembering where it ended. */
  function take() {
    const segment = stampSegment(vad.front(false), fed, emitted)
    emitted = Math.round(segment.t1 * SAMPLE_RATE)
    vad.pop()
    // The closed segment has been stamped; the next preview (if speech is
    // still continuing after a duration-capped cut) starts from `emitted`.
    active = null
    return segment
  }

  /** @param {Float32Array} chunk @returns {{samples: Float32Array, t0: number, t1: number}[]} */
  function feed(chunk) {
    let merged = chunk
    if (pending.length) {
      merged = new Float32Array(pending.length + chunk.length)
      merged.set(pending)
      merged.set(chunk, pending.length)
    }
    const out = []
    let offset = 0
    for (; offset + FRAME <= merged.length; offset += FRAME) {
      // Own just this frame: the caller may recycle its input, and one short
      // history entry must not retain an entire imported audio buffer.
      const frame = merged.slice(offset, offset + FRAME)
      history.push(frame)
      if (history.length > HISTORY_FRAMES) history.shift()
      vad.acceptWaveform(frame)
      fed += FRAME
      while (!vad.isEmpty()) out.push(take())
      if (vad.isDetected()) {
        if (active) active.chunks.push(frame)
        else active = startPreview()
      } else {
        active = null
      }
    }
    pending = merged.slice(offset)
    return out
  }

  /**
   * The speech currently held by VAD, for interim recognition only.
   * Null when no speech is being detected. The returned samples are a copy;
   * callers may hand them to an offline decoder without affecting `feed`.
   *
   * `samples` ends at the last VAD frame (t1); `streamingSamples` additionally
   * includes any pending input. Streaming continues with the next complete
   * capture chunk, so this remainder would otherwise be skipped at startup.
   * Both views share a fresh snapshot, never internal or previous audio.
   * @returns {{samples: Float32Array, streamingSamples: Float32Array, t0: number, t1: number} | null}
   */
  function preview() {
    if (!active) return null
    const length = fed - active.start
    if (length < Math.round(0.25 * SAMPLE_RATE)) return null
    const streamingSamples = new Float32Array(length + pending.length)
    let offset = 0
    for (const chunk of active.chunks) {
      streamingSamples.set(chunk, offset)
      offset += chunk.length
    }
    streamingSamples.set(pending, length)
    return {
      samples: streamingSamples.subarray(0, length),
      streamingSamples,
      t0: active.start / SAMPLE_RATE,
      t1: fed / SAMPLE_RATE,
    }
  }

  /** Flush the tail at end of stream. */
  function flush() {
    if (pending.length) {
      const chunk = pending
      pending = new Float32Array(0)
      const padded = new Float32Array(FRAME)
      padded.set(chunk)
      vad.acceptWaveform(padded)
      // The detector needs whole frames, but the zeros added to fill this one are
      // not audio: they must not advance the stream clock, or every timestamp
      // derived from `seconds` overruns the recording by up to one frame.
      fed += chunk.length
    }
    vad.flush()
    const out = []
    while (!vad.isEmpty()) out.push(take())
    active = null
    history.length = 0
    return out
  }

  return {
    feed,
    flush,
    preview,
    /** True while VAD is holding speech that a preview could decode. */
    hasActiveSpeech: () => Boolean(active && active.chunks.length > 0),
    get seconds() {
      return fed / SAMPLE_RATE
    },
  }
}

export { SAMPLE_RATE }
