import type { PianoKeyData } from '../data/keys'

/*
  useKeyboardInput: computer keyboard -> piano keys.
  Old version: the document 'keydown' listener at the bottom of ../app.js.

  TODO (Step 7):
  - Build a Map from letter to key data (from KEYS) once.
  - useEffect: add a 'keydown' listener on window and REMOVE it in the cleanup.
  - Ignore e.repeat so holding a key doesn't retrigger the note.
  - Call onPress(keyData) for a matching letter.
  - Gotcha: if onPress changes every render, either list it in the deps or
    keep the latest one in a ref. Be ready to explain "stale closure".
*/
export function useKeyboardInput(_onPress: (data: PianoKeyData) => void) {}
