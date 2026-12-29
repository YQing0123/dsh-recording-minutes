/**
 * Fresh state for one engine runtime.
 *
 * The fields are grouped by the service that owns their writes. They are still
 * merged into the legacy flat `runtime.state` object so routes and services
 * migrate incrementally without changing `/state` or persisted data.
 */

/** Capture and the active/last meeting. */
export function createRecordingState() {
  return {
    status: 'idle',
    dir: null,
    startedAt: null,
    recordingDeadline: null,
    recordingEvent: null,
    receivedSamples: 0,
    captions: [],
    seq: 0,
    tracks: [],
    paused: false,
    pausedAt: null,
    pausedTotalMs: 0,
    // The desktop control window lives outside the page after it is spawned.
    // The renderer tells us when it should be visible (away from the live page,
    // or when DSH is not the frontmost app); /focus is its "back to recording"
    // signal, consumed by the always-mounted page overlay.
    controlVisible: false,
    // "Hide for this meeting" is intentionally temporary: a new recording
    // always starts with the control window available again.
    controlHiddenForMeeting: false,
    focusRequest: 0,
  }
}

/** The last speaker-separation result; job activity lives in the diarization service. */
export function createSpeakerResultState() {
  return {
    speakerCount: 0,
    speakerQuality: null,
    speakerTracks: null,
    diarizationRev: 0,
    speakerNamesRev: 0,
  }
}

/** Model catalogue last sent to connected pages. */
export function createModelState() {
  return { llmRoutes: [] }
}

/**
 * Return an independent state object for one runtime. Every array/object field
 * that is safe to preallocate is created fresh; a second runtime must not see
 * mutations made by the first.
 */
export function createRuntimeState() {
  return {
    ...createRecordingState(),
    ...createSpeakerResultState(),
    ...createModelState(),
  }
}
