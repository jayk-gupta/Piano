# Piano (React + TypeScript + Vite) — work in progress

This folder is the React version of the piano. **It is a scaffold:** every file has
placeholders and `TODO (Step N)` comments. The working piano is still the plain
HTML/CSS/JS version in the repository root, and that is what the live site serves.

## Run it

Needs Node.js 20+.

```bash
cd react
npm install
npm run dev      # http://localhost:5173
```

Other scripts: `npm run build` (type-check and build), `npm run lint`, `npm run preview`.

## Where to start

Follow **[PLAN.md](./PLAN.md)** step by step.

```
src/
  main.tsx                 entry point (done)
  App.tsx                  page layout            -> Step 3
  data/keys.ts             the 25 keys as data    -> Step 2
  components/Piano.tsx     keyboard + state       -> Steps 3, 6, 7, 8
  components/PianoKey.tsx  one key                -> Steps 3, 6, 8
  audio/audioEngine.ts     Web Audio, no React    -> Step 4
  hooks/usePianoAudio.ts   engine <-> React       -> Step 5
  hooks/useKeyboardInput.ts letter keys           -> Step 7
```

## Sound credits

Instrument samples (piano, strings, sitar) in `public/sounds/instruments/` are from the
FluidR3_GM soundfont by Frank Wen via [gleitz/midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts),
licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). See `public/sounds/instruments/CREDITS.md`.
