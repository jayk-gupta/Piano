/*
  Piano = the whole keyboard. Owns "which keys are pressed right now".

  TODO (Step 3): render the keys.
  - Import KEYS from '../data/keys'.
  - Render white keys in one row and black keys on top, like ../index.html.
  - Use KEYS.map(...) and give each element a stable `key` prop (the key id,
    not the array index).

  TODO (Step 6): mouse / touch input.
  - Get `play` from the usePianoAudio() hook.
  - Pass an onPress callback to each <PianoKey>.

  TODO (Step 7): computer keyboard input.
  - Call useKeyboardInput(...) here so letter keys also play notes.

  TODO (Step 8): pressed animation for BOTH mouse and keyboard.
  - Keep the pressed key ids in state here (lifting state up) and pass
    `isPressed` down to each <PianoKey>.
*/
export default function Piano() {
  return <div className="placeholder">Piano keys go here (Steps 3 to 8)</div>
}
