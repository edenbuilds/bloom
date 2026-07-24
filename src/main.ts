import "./style.css";
import { FramePlayer } from "./frames";
import { VisionEngine } from "./vision";

const gate = document.querySelector<HTMLElement>("#gate")!;
const experience = document.querySelector<HTMLElement>("#experience")!;
const startBtn = document.querySelector<HTMLButtonElement>("#start-btn")!;
const gateError = document.querySelector<HTMLElement>("#gate-error")!;
const camera = document.querySelector<HTMLVideoElement>("#camera")!;
const canvas = document.querySelector<HTMLCanvasElement>("#bloom-canvas")!;
const statusEl = document.querySelector<HTMLElement>("#status")!;
const guideEl = document.querySelector<HTMLElement>("#guide")!;
const cueRaise = document.querySelector<HTMLElement>("#cue-raise")!;
const meterRaise = document.querySelector<HTMLElement>("#meter-raise")!;
const bloomFill = document.querySelector<HTMLElement>("#bloom-fill")!;

// Smoothing: hand signal eases in, bloom follows a touch slower for cinematic feel.
const RAISE_SMOOTH = 7.5;
const BLOOM_SMOOTH = 4.2;

const player = new FramePlayer(canvas);
const vision = new VisionEngine();

let layoutTimer = 0;
function scheduleLayoutUpdate() {
  window.clearTimeout(layoutTimer);
  layoutTimer = window.setTimeout(() => player.updateLayout(), 120);
}

window.addEventListener("resize", scheduleLayoutUpdate, { passive: true });
window.addEventListener("orientationchange", () => {
  requestAnimationFrame(() => player.updateLayout());
});

let raiseSmooth = 0;
let bloom = 0;
let lastTs = 0;
let running = false;
let fullyOpened = false;
let guideText = "";
let statusText = "";

function setScale(el: HTMLElement, value: number) {
  el.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function guideFor(raise: number, handsSeen: number) {
  if (fullyOpened && bloom > 0.92) {
    return "Fully open. Lower your hand to close it.";
  }
  if (handsSeen === 0) {
    return "Raise a hand into the frame.";
  }
  if (raise < 0.25) {
    return "A little higher.";
  }
  if (raise < 0.7) {
    return "Keep lifting to open the bloom.";
  }
  return "Hold it there.";
}

function statusFor(raise: number, handsSeen: number) {
  if (handsSeen === 0) return "Looking for your hand";
  if (raise > 0.7) return "Blooming";
  if (raise > 0.25) return "Opening";
  return "Hand found";
}

function tick(ts: number) {
  if (!running) return;
  const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
  lastTs = ts;

  const reading = vision.detect(camera);

  // Exponential smoothing keeps jitter out of the bloom.
  const raiseAlpha = 1 - Math.exp(-RAISE_SMOOTH * dt);
  const bloomAlpha = 1 - Math.exp(-BLOOM_SMOOTH * dt);
  raiseSmooth += (reading.raise - raiseSmooth) * raiseAlpha;

  const target = easeOutCubic(raiseSmooth);
  bloom += (target - bloom) * bloomAlpha;

  if (bloom >= 0.97) fullyOpened = true;
  if (bloom < 0.2) fullyOpened = false;

  const active = reading.handsSeen > 0 && raiseSmooth > 0.18;

  player.setProgress(bloom);
  setScale(meterRaise, raiseSmooth);
  setScale(bloomFill, bloom);
  cueRaise.dataset.active = String(active);

  const nextStatus = statusFor(raiseSmooth, reading.handsSeen);
  const nextGuide = guideFor(raiseSmooth, reading.handsSeen);
  if (nextStatus !== statusText) {
    statusText = nextStatus;
    statusEl.textContent = nextStatus;
  }
  if (nextGuide !== guideText) {
    guideText = nextGuide;
    guideEl.textContent = nextGuide;
  }

  requestAnimationFrame(tick);
}

function loadLabel(progress: number) {
  if (progress < 0.55) return `Downloading ${Math.round(progress * 100)}%`;
  if (progress < 1) return `Opening ${Math.round(progress * 100)}%`;
  return "Start";
}

async function preloadFrames() {
  await player.load("/tulip/manifest.json", "/tulip/frames.bin", (p) => {
    startBtn.textContent = loadLabel(p);
  });
}

async function start() {
  gateError.hidden = true;
  startBtn.disabled = true;
  startBtn.textContent = "One moment…";

  try {
    if (!player.isReady) {
      await preloadFrames();
    }

    startBtn.textContent = "Asking for camera…";
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: "user",
        width: { ideal: 320 },
        height: { ideal: 240 },
        frameRate: { ideal: 30, max: 30 },
      },
    });
    camera.srcObject = stream;
    camera.muted = true;
    camera.playsInline = true;
    await camera.play();

    startBtn.textContent = "Warming up…";
    if (!vision.isReady) {
      await vision.init();
    }

    gate.hidden = true;
    experience.hidden = false;
    running = true;
    lastTs = 0;
    raiseSmooth = 0;
    bloom = 0;
    requestAnimationFrame(tick);
  } catch (err) {
    console.error(err);
    startBtn.disabled = false;
    startBtn.textContent = "Try again";
    const message =
      err instanceof DOMException && err.name === "NotAllowedError"
        ? "Camera permission is needed for this. You can allow it in your browser settings, then try again."
        : "Something got in the way. Check your camera and try once more.";
    gateError.textContent = message;
    gateError.hidden = false;
  }
}

startBtn.addEventListener("click", () => {
  void start();
});

void (async () => {
  startBtn.textContent = "Downloading…";
  startBtn.disabled = true;
  gateError.hidden = true;

  try {
    await player.drawPoster("/tulip/poster.jpg");
    await preloadFrames();
    startBtn.textContent = "Start";
    startBtn.disabled = false;
  } catch (err) {
    console.error(err);
    startBtn.textContent = "Try again";
    startBtn.disabled = false;
    gateError.textContent =
      "Could not load the bloom. Check your connection, refresh the page, and try again.";
    gateError.hidden = false;
  }
})();
