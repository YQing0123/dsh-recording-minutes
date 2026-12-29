// Runs on the audio rendering thread, independently of renderer timeouts.
// Send complete render quanta; no private tail is left behind on disconnect.
class MeetingInput extends AudioWorkletProcessor {
  constructor() {
    super()
    this.epoch = 0
    this.port.onmessage = event => { this.epoch = event.data }
  }

  process(inputs) {
    const input = inputs[0]?.[0]
    if (this.epoch && input?.length) {
      const samples = input.slice()
      this.port.postMessage({ epoch: this.epoch, samples }, [samples.buffer])
    }
    return true
  }
}
registerProcessor('rm-meeting-input', MeetingInput)
