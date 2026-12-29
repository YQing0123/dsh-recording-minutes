/**
 * Cross-process constants shared by the host, engine, client bundle and tools.
 *
 * Keep this module pure data: no Node built-ins and no browser globals. The
 * client build bundles it, while Node imports the same values directly.
 */

/** The engine binds and accepts requests only on loopback. */
export const ENGINE_HOST = '127.0.0.1'
export const DEFAULT_ENGINE_PORT = 41872

/** Capture sources in their on-wire channel order. */
export const TRACK_IDS = Object.freeze(['mic', 'remote'])
export const TRACK_FILES = Object.freeze({ mic: 'mic.wav', remote: 'remote.wav' })
export const TRACKS_FILE = 'tracks.json'

export const MINUTES_FILE = 'minutes.md'
export const MINUTES_AUDIT_FILE = 'minutes.audit.json'

/**
 * The on-disk layout of one meeting directory. Writers and readers import this
 * object so a new name cannot be added on only one side.
 */
export const MEETING_FILES = Object.freeze({
  audio: 'audio.wav',
  tracks: TRACKS_FILE,
  transcript: 'transcript.jsonl',
  finalTranscript: 'transcript.final.jsonl',
  whisperTranscript: 'transcript.whisper.jsonl',
  aiCorrections: 'ai-corrections.json',
  meta: 'meta.json',
  translations: 'translations.json',
  speakers: 'speakers.json',
  speakerNames: 'speaker-names.json',
  minutes: MINUTES_FILE,
  minutesAudit: MINUTES_AUDIT_FILE,
})

/**
 * Fresh-install defaults. `settingsVersion` is file metadata and therefore not
 * part of this object. Fields kept for compatibility are documented beside the
 * normalisers in engine/settings-store.js.
 */
import { DEFAULT_FINAL_ASR_MODEL, DEFAULT_LIVE_ASR_MODEL } from './asr-catalog.js'

export const DEFAULT_SETTINGS = Object.freeze({
  refine: false,
  refineMaxMinutes: 30,
  maxRecordingHours: 6,
  threads: 4,
  translateTo: Object.freeze([]),
  autoMinutes: true,
  minRms: 0.0009,
  expectedSpeakers: 0,
  micExpectedSpeakers: 0,
  remoteExpectedSpeakers: 0,
  voiceprintMatching: false,
  // The native subtitle bar is opt-in now: DSH already has its own chrome and
  // most recordings want only the in-page live transcript.
  overlayEnabled: false,
  overlayScale: 1,
  overlayDrag: false,
  overlayLines: 3,
  // A compact recording control that lives inside DSH. It appears only while
  // another panel is open and is separate from the desktop subtitle window.
  floatingControlEnabled: true,
  meetingLanguage: 'auto',
  minutesModel: 'auto',
  minutesLanguage: 'auto',
  minutesEffort: 'auto',
  minutesPrompt: '',
  translateModel: 'auto',
  translateEffort: 'off',
  translateContext: 2,
  aiCorrect: true,
  aiCorrectModel: 'auto',
  aiCorrectEffort: 'off',
  aiCorrectPrompt: '',
  retranslateModel: 'auto',
  retranslateEffort: 'auto',
  retranslateBudget: 8000,
  remoteMeeting: true,
  micProcessing: 'clean',
  micDeviceId: '',
  farField: true,
  // Selected recognition engines. The default live model is the optional
  // X-ASR 480 ms package; until it is downloaded, preview falls back to the
  // built-in SenseVoice path and the settings page offers the download.
  asrLiveModel: DEFAULT_LIVE_ASR_MODEL,
  asrFinalModel: DEFAULT_FINAL_ASR_MODEL,
  // Interim captions while someone is still speaking. Off is the default: a
  // closed utterance is recognized once, and the final caption still appears
  // as soon as the speaker pauses. Turn on for character-by-character previews.
  streamPreview: false,
})

/**
 * Fresh-install defaults for a platform. macOS requires an explicit opt-in for
 * computer-output capture; every other platform keeps remote capture on.
 *
 * @param {NodeJS.Platform} platform
 */
export const defaultSettingsForPlatform = platform =>
  platform === 'darwin' ? { ...DEFAULT_SETTINGS, remoteMeeting: false } : DEFAULT_SETTINGS
