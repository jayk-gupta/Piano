/*
  The data that describes every key. This replaces the 25 querySelector
  constants and the KEYS table in ../app.js.

  React idea: UI = function(data). Keep data in one place and let
  components render it.
*/

export type KeyColor = 'white' | 'black'

export type PianoKeyData = {
  id: number // 1 to 25, left to right (same numbers as .key-1 ... .key-25 in the old HTML)
  note: string // e.g. 'C4', 'C#4' (for display / debugging)
  file: string // path under public/, e.g. '/sounds/261-C.mp3'
  letter: string // computer keyboard key, e.g. 'a'
  color: KeyColor
}

/*
  TODO (Step 2): fill in all 25 keys. Copy the values from the KEYS table
  at the top of ../app.js. Two examples of the shape:

  { id: 1, note: 'C4',  file: '/sounds/261-C.mp3',       letter: 'a', color: 'white' },
  { id: 2, note: 'C#4', file: '/sounds/277-C-sharp.mp3', letter: 'w', color: 'black' },
*/
export const KEYS: PianoKeyData[] = []
