/*
  Audio engine: plain TypeScript, NO React in this file.

  Why keep it outside React? Sound must start in a few milliseconds. React
  re-renders should never create AudioContexts or reload files. A plain
  module is also easy to test and reuse (MIDI input in a later PR will use it).

  Old version: fetch + decodeAudioData + AudioBufferSourceNode in ../app.js.
  Read that code first; this file is the same logic with types.
*/

export type AudioEngine = {
  /** Fetch and decode every file once. Resolves when all are ready. */
  load: (files: string[]) => Promise<void>
  /** Start a note immediately. Must be cheap: no fetching here. */
  play: (file: string) => void
  /** Free the AudioContext (used in the hook's cleanup). */
  close: () => void
}

/*
  TODO (Step 4): implement createAudioEngine.
  1. Create ONE AudioContext ({ latencyHint: 'interactive' }).
  2. Keep a Map<string, AudioBuffer> of decoded files.
  3. load(): fetch every file in parallel (Promise.all), decode, store in the Map.
  4. play(): resume() the context if it isn't 'running', then create a buffer
     source, connect it to ctx.destination and start() it.
  5. close(): ctx.close().
*/
export function createAudioEngine(): AudioEngine {
  return {
    load: async (_files) => {},
    play: (_file) => {},
    close: () => {},
  }
}
