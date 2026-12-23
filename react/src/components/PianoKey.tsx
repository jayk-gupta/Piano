import type { PianoKeyData } from '../data/keys'

/*
  PianoKey = one white or black key. It should stay "dumb": it only shows
  props and reports presses. It does NOT play sound itself.

  Old version: one <div class="key white-key key-N"> in ../index.html
  plus its listener in ../app.js.
*/

export type PianoKeyProps = {
  data: PianoKeyData
  isPressed: boolean
  onPress: (data: PianoKeyData) => void
}

/*
  TODO (Step 3): render the key.
  - White or black styling from data.color.
  - Show data.letter on the key like the old version.

  TODO (Step 6): call onPress on pointer DOWN, not on click.
  - Use onPointerDown. Ignore non-left mouse buttons (e.button !== 0).
  - Call e.preventDefault() so fast clicks don't select text.
  - Why not onClick? Write the answer here in one line:

  TODO (Step 8): add the "pressed" className when isPressed is true.
*/
export default function PianoKey(_props: PianoKeyProps) {
  return <div className="placeholder">Key</div>
}
