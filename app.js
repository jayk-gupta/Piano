// Piano: low-latency playback with the Web Audio API.
//
// Why this is fast:
// 1. Every note is downloaded and decoded ONCE when the page loads,
//    then kept in memory as an AudioBuffer.
// 2. Playing a note just creates a tiny AudioBufferSourceNode from that
//    buffer, which starts in a few milliseconds (no network, no decoding).
// 3. Mouse/touch use "pointerdown", so the sound starts when the key is
//    pressed, not when the mouse button is released (as "click" does).

const NOTES_DIR = "24-paino-keys/";

// One row per key: [key element class, note file, keyboard key, pressed element class]
// For black keys the press animation is shown on the inner ".black-N" element.
const KEYS = [
  ["key-1", "261-C.mp3", "a", "key-1"],
  ["key-2", "277-C-sharp.mp3", "w", "black-1"],
  ["key-3", "293-D.mp3", "s", "key-3"],
  ["key-4", "311-D-sharp.mp3", "e", "black-2"],
  ["key-5", "329-E.mp3", "d", "key-5"],
  ["key-6", "349-F.mp3", "f", "key-6"],
  ["key-7", "369F-sharp.mp3", "r", "black-3"],
  ["key-8", "391-G.mp3", "g", "key-8"],
  ["key-9", "415-G-sharp.mp3", "t", "black-4"],
  ["key-10", "440-A.mp3", "h", "key-10"],
  ["key-11", "466-A-sharp.mp3", "y", "black-5"],
  ["key-12", "495-B.mp3", "j", "key-12"],
  // Higher octave
  ["key-13", "HIGHER-OCTAVE/523-C.mp3", "k", "key-13"],
  ["key-14", "HIGHER-OCTAVE/545-C-sharp.mp3", "u", "black-6"],
  ["key-15", "HIGHER-OCTAVE/587-D.mp3", "l", "key-15"],
  ["key-16", "HIGHER-OCTAVE/622-D-sharp.mp3", "i", "black-7"],
  ["key-17", "HIGHER-OCTAVE/659-E.mp3", ";", "key-17"],
  ["key-18", "HIGHER-OCTAVE/698-F.mp3", '"', "key-18"],
  ["key-19", "HIGHER-OCTAVE/698-F-sharp.mp3", "o", "black-8"],
  ["key-20", "HIGHER-OCTAVE/783-G.mp3", "v", "key-20"],
  ["key-21", "HIGHER-OCTAVE/830-G-sharp.mp3", "p", "black-9"],
  ["key-22", "HIGHER-OCTAVE/880-A.mp3", "b", "key-22"],
  ["key-23", "HIGHER-OCTAVE/932-A-sharp.mp3", "[", "black-10"],
  ["key-24", "HIGHER-OCTAVE/987-B.mp3", "n", "key-24"],
  ["key-25", "HIGHER-OCTAVE/1046-C.mp3", "m", "key-25"],
];

const PRESS_MS = 200;

const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioCtx = AudioCtx ? new AudioCtx({ latencyHint: "interactive" }) : null;

// Build lookup tables once instead of querying the DOM on every press.
const notes = KEYS.map(([keyClass, file, letter, pressClass]) => {
  const url = NOTES_DIR + file;
  return {
    url,
    letter,
    keyEl: document.querySelector("." + keyClass),
    pressEl: document.querySelector("." + pressClass),
    pressCss: pressClass.startsWith("black") ? "black-press" : "press",
    buffer: null,
    fallback: null, // preloaded <audio>, only used if Web Audio can't be used
    timer: 0,
  };
});
const notesByLetter = new Map(notes.map((n) => [n.letter, n]));

// Fallback for browsers without Web Audio, or when a file can't be fetched
// (for example when index.html is opened directly via file://).
function preloadFallback(note) {
  if (!note.fallback) {
    note.fallback = new Audio(note.url);
    note.fallback.preload = "auto";
  }
}

// Download and decode every note up front, all in parallel.
if (!audioCtx) {
  notes.forEach(preloadFallback);
} else {
  notes.forEach((note) => {
    fetch(note.url)
      .then((res) => {
        if (!res.ok) throw new Error(res.status + " " + note.url);
        return res.arrayBuffer();
      })
      .then((data) => audioCtx.decodeAudioData(data))
      .then((buffer) => {
        note.buffer = buffer;
      })
      .catch(() => preloadFallback(note));
  });
}

function playNote(note) {
  if (audioCtx && note.buffer) {
    // Browsers keep audio suspended until the first user gesture.
    if (audioCtx.state !== "running") audioCtx.resume();
    const source = audioCtx.createBufferSource();
    source.buffer = note.buffer;
    source.connect(audioCtx.destination);
    source.start();
  } else {
    // Still loading (or failed): use a preloaded <audio> element.
    // Clone it so the same note can overlap itself, like before.
    preloadFallback(note);
    const audio = note.fallback.cloneNode();
    audio.play().catch(() => {});
  }
  showPress(note);
}

function showPress(note) {
  note.pressEl.classList.add(note.pressCss);
  clearTimeout(note.timer);
  note.timer = setTimeout(() => note.pressEl.classList.remove(note.pressCss), PRESS_MS);
}

// Mouse, pen and touch: play on press.
notes.forEach((note) => {
  note.keyEl.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return; // left button / touch / pen only
    e.preventDefault(); // avoid text selection and focus changes on fast clicks
    playNote(note);
  });
});

// Computer keyboard.
document.addEventListener("keydown", (e) => {
  if (e.repeat) return; // holding a key down should not retrigger the note
  const note = notesByLetter.get(e.key);
  if (note) playNote(note);
});
