/*
  usePianoAudio: connects the plain audio engine to React.

  TODO (Step 5):
  - Keep the engine in useRef, not useState. Changing it must not
    re-render, and it must survive re-renders. (Write why in one line.)
  - In useEffect (empty deps): create the engine, call load() with every
    file from KEYS, set `ready` to true when done.
  - Return a cleanup function that calls close().
  - Dev gotcha: React StrictMode runs effects twice in development
    (mount, unmount, mount). Your cleanup must make that safe.
  - Return { ready, play } where play(file) calls engine.play(file).
*/
export function usePianoAudio() {
  const ready = false
  const play = (_file: string) => {}
  return { ready, play }
}
