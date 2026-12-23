# Plan: port the piano to React + TypeScript

**Goal:** the React version looks and plays exactly like the current piano
(25 keys, same letters, instant sound). No new features yet.

**How to use this plan**
- Do one step at a time. Each step ends with a **Done when** check.
- Commit after each step (`git commit -m "Step 2: key data"`), so you can see your progress.
- The old code is your reference: `../app.js`, `../index.html`, `../style.css`.
- Stuck? Ask Claude for a **hint**, not the code. Then ask Claude to review your step.
- After each step, answer the **Explain it** questions out loud. They are the
  questions an interviewer would ask about this project.

---

## Step 0: Run the scaffold (10 min)
`npm install`, then `npm run dev`, then open http://localhost:5173.

**Done when:** you see the dashed placeholder boxes.
**Explain it:** What does Vite do in dev mode and in `npm run build`? Why not Create React App or Next.js here?

## Step 1: Assets (15 min)
Copy the sound files and images into `public/`:
- `../24-paino-keys/` to `public/sounds/` (keep the `HIGHER-OCTAVE` subfolder)
- `../orion-nebula-ga2ecc6324_1920.jpg` and `../Favicon/` to `public/`
- Add the favicon `<link>` tags to `react/index.html`.

**Done when:** http://localhost:5173/sounds/261-C.mp3 plays in the browser.
**Explain it:** What is the difference between a file in `public/` and a file you `import` from `src/`?

## Step 2: Key data (20 min) — `src/data/keys.ts`
Fill the `KEYS` array with all 25 keys from the table at the top of `../app.js`.

**Done when:** `console.log(KEYS.length)` in `App.tsx` prints 25, and `npm run build` has no type errors.
**Explain it:** Why describe keys as data instead of writing 25 components? What does the `KeyColor` union type protect you from?

## Step 3: Static UI and styles (1 to 2 h) — `App.tsx`, `Piano.tsx`, `PianoKey.tsx`, `index.css`
- Port the heading and footer from `../index.html` to JSX.
- In `Piano`, render white keys and black keys from `KEYS` with `.map()`.
- In `PianoKey`, render one key with its letter.
- Port the CSS. Black-key positions can stay as they are in `../style.css`.

**Done when:** it looks the same as the live site, side by side. There's no sound yet.
**Explain it:** What is the `key` prop for, and why not use the array index? What are props?

## Step 4: Audio engine (45 min) — `src/audio/audioEngine.ts`
Port the Web Audio code from `../app.js` into `createAudioEngine()` (steps are in the file).
Test it without React: call it temporarily from `main.tsx` and play one file after a click.

**Done when:** one note plays instantly from a temporary test button.
**Explain it:** Why is `new Audio(url).play()` slow and an `AudioBuffer` fast? Why does the browser block sound until the first click?

## Step 5: `usePianoAudio` hook (45 min)
Connect the engine to React with `useRef` and `useEffect` (steps are in the file).

**Done when:** `ready` becomes `true` after load, and there are no errors when StrictMode mounts twice.
**Explain it:** `useRef` vs `useState`? What does the cleanup function do? Why does StrictMode run effects twice?

## Step 6: Mouse and touch (30 min) — `PianoKey.tsx`, `Piano.tsx`
`onPointerDown` on each key, then `onPress`, then `play(file)`.

**Done when:** every key plays its note on mouse down, also on your phone.
**Explain it:** Why `pointerdown` and not `click`? What is a callback prop?

## Step 7: Computer keyboard (30 min) — `useKeyboardInput.ts`
Letters play notes; holding a key does not repeat.

**Done when:** all 25 letters work (including `;`, `"` and `[`), and holding `a` plays once.
**Explain it:** Why must you remove the listener in cleanup? What is a stale closure?

## Step 8: Pressed animation (30 min) — `Piano.tsx`, `PianoKey.tsx`
Keep pressed key ids in `Piano` state; the key gets the `pressed` class for 200 ms.

**Done when:** keys move down for both mouse and keyboard presses, and fast repeated presses don't break it.
**Explain it:** What does "lifting state up" mean, and why does the state live in `Piano` and not in `PianoKey`?

## Step 9: Final check (20 min)
Compare with the live site: all 25 keys by mouse and keyboard, same look, no console errors.
Run `npm run lint` and `npm run build`. Then ask Claude to review the whole PR.

## Step 10: Switch the live site (with Claude)
Only when Step 9 passes. Set Netlify to base directory `react`, build command
`npm run build`, publish directory `react/dist`. Then move the old files into `legacy/` or delete them.
Claude can do this step as its own PR.

---

**After this:** bigger keyboard, MIDI input from your real piano, glow visualizer,
then record, replay and export, one PR each.
