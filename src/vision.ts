import {
  FilesetResolver,
  HandLandmarker,
  type NormalizedLandmark,
} from "@mediapipe/tasks-vision";

export type VisionReading = {
  raise: number;
  handsSeen: number;
};

const WASM =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32/wasm";
const HAND_MODEL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

/**
 * How high the hand is raised in frame.
 * MediaPipe y: 0 = top of frame, 1 = bottom.
 * Raise your hand toward the top of the screen to bloom.
 */
function scoreRaise(hands: NormalizedLandmark[][]): number {
  if (hands.length === 0) return 0;

  let best = 0;
  for (const h of hands) {
    const wrist = h[0];
    const index = h[8];
    const middle = h[12];
    // Use the highest point of the hand (lowest y).
    const tipY = Math.min(wrist.y, index.y, middle.y);
    // Low in frame (~0.85) = closed. High in frame (~0.2) = fully open.
    const raise = clamp01((0.82 - tipY) / 0.55);
    best = Math.max(best, raise);
  }
  return best;
}

export class VisionEngine {
  private hands!: HandLandmarker;
  private ready = false;

  async init() {
    const vision = await FilesetResolver.forVisionTasks(WASM);
    const options = {
      runningMode: "VIDEO" as const,
      numHands: 2,
      minHandDetectionConfidence: 0.35,
      minHandPresenceConfidence: 0.35,
      minTrackingConfidence: 0.35,
    };

    try {
      this.hands = await HandLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: HAND_MODEL, delegate: "GPU" },
        ...options,
      });
    } catch {
      this.hands = await HandLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: HAND_MODEL, delegate: "CPU" },
        ...options,
      });
    }
    this.ready = true;
  }

  get isReady() {
    return this.ready;
  }

  detect(video: HTMLVideoElement): VisionReading {
    if (!this.ready || video.readyState < 2) {
      return { raise: 0, handsSeen: 0 };
    }

    const handResult = this.hands.detectForVideo(video, performance.now());
    const landmarks = handResult.landmarks ?? [];

    return {
      raise: scoreRaise(landmarks),
      handsSeen: landmarks.length,
    };
  }
}
