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
 */
function scoreRaise(hands: NormalizedLandmark[][]): number {
  if (hands.length === 0) return 0;

  let best = 0;
  for (const h of hands) {
    const wrist = h[0];
    const index = h[8];
    const middle = h[12];
    const ring = h[16];
    const pinky = h[20];

    // Highest point of the hand in frame.
    const tipY = Math.min(wrist.y, index.y, middle.y, ring.y, pinky.y);
    // Palm height gives a stable baseline for the raise gesture.
    const palmY = (h[0].y + h[5].y + h[9].y + h[13].y + h[17].y) / 5;
    const reach = palmY - tipY;

    // Closed hand low in frame (~0.78+) opens as the hand lifts toward ~0.18.
    const heightScore = clamp01((0.8 - tipY) / 0.52);
    const reachScore = clamp01(reach / 0.28);
    const raise = heightScore * 0.72 + reachScore * 0.28;
    best = Math.max(best, raise);
  }
  return best;
}

export class VisionEngine {
  private hands!: HandLandmarker;
  private ready = false;
  private lastVideoTime = -1;
  private lastReading: VisionReading = { raise: 0, handsSeen: 0 };

  async init() {
    const vision = await FilesetResolver.forVisionTasks(WASM);
    const options = {
      runningMode: "VIDEO" as const,
      numHands: 2,
      minHandDetectionConfidence: 0.25,
      minHandPresenceConfidence: 0.25,
      minTrackingConfidence: 0.25,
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
    if (!this.ready || video.readyState < 2 || video.videoWidth === 0) {
      return { raise: 0, handsSeen: 0 };
    }

    const now = performance.now();
    if (video.currentTime === this.lastVideoTime) {
      return this.lastReading;
    }
    this.lastVideoTime = video.currentTime;

    const handResult = this.hands.detectForVideo(video, now);
    const landmarks = handResult.landmarks ?? [];

    this.lastReading = {
      raise: scoreRaise(landmarks),
      handsSeen: landmarks.length,
    };
    return this.lastReading;
  }
}
