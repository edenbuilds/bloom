# AGENTS

**Bloom** — a Vite + TypeScript webcam hand-tracking web app. Raise a hand → a tulip blooms open; lower it → it closes. Camera stays on-device and is never displayed. Source in `src/`, prebuilt tulip frames in `public/tulip/`.

## Cursor Cloud specific instructions

Environment is refreshed on startup by the update script (`npm install`). The notes below are non-obvious caveats; standard commands live in `package.json` and `README.md`.

- Package manager is **npm** (`package-lock.json`). Node 18+ is fine (built with Node 22).
- Dev server: `npm run dev` → Vite on **port 5175** (fixed in `vite.config.ts`).
- There is **no lint script and no test framework**. The quality/type gate is `npm run build` (`tsc && vite build`); run it to typecheck.
- **Runtime network egress is required**: the MediaPipe hand-tracking WASM is fetched from `cdn.jsdelivr.net` and the model (`hand_landmarker.task`) from `storage.googleapis.com` at runtime (see `src/vision.ts`). These are not bundled; without egress the "Warming up…" step never completes.
- Core functionality needs a camera **and a visible hand**. To exercise the bloom in a headless cloud VM without a real webcam, launch Chrome with a fake camera fed by a video/image of raised open hands, e.g.:
  `google-chrome --use-fake-ui-for-media-stream --use-fake-device-for-media-stream --use-file-for-fake-video-capture=/tmp/hands.y4m http://localhost:5175/`
  Generate the `.y4m` from a hand image with ffmpeg. In `src/vision.ts`, `raise` is driven by how high the fingertips are in frame, so place the hand high (small y) to fully open the flower. The desktop X display is `:1`.
