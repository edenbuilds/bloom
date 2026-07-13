export type Manifest = {
  v: number;
  width: number;
  height: number;
  scrollLength: number;
  frames: number[];
};

export class FramePlayer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bitmaps: ImageBitmap[] = [];
  private lastProgress = -1;
  private ready = false;
  private fitMode: "contain" | "cover" | null = null;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) throw new Error("Canvas unsupported");
    this.canvas = canvas;
    this.ctx = ctx;
    this.applyFit();
  }

  get isReady() {
    return this.ready;
  }

  get frameCount() {
    return this.bitmaps.length;
  }

  /** Toggle CSS object-fit mode so the GPU scales frames — no per-frame rescale. */
  applyFit() {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const viewAspect = vw / vh;
    const useContain = vw <= 768 || viewAspect < 0.85;
    const mode = useContain ? "contain" : "cover";
    if (mode === this.fitMode) return;
    this.fitMode = mode;
    this.canvas.classList.toggle("fit-contain", useContain);
    this.canvas.classList.toggle("fit-cover", !useContain);
  }

  async drawPoster(url: string) {
    const img = new Image();
    img.src = url;
    await img.decode();
    this.canvas.width = img.naturalWidth || 1920;
    this.canvas.height = img.naturalHeight || 1080;
    this.applyFit();
    this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
  }

  async load(
    manifestUrl: string,
    framesUrl: string,
    onProgress?: (p: number) => void,
  ) {
    const [manifestRes, binRes] = await Promise.all([
      fetch(manifestUrl),
      fetch(framesUrl),
    ]);
    if (!manifestRes.ok || !binRes.ok) {
      throw new Error("Could not load the tulip frames.");
    }

    const manifest = (await manifestRes.json()) as Manifest;
    const buffer = await binRes.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    this.canvas.width = manifest.width;
    this.canvas.height = manifest.height;
    this.applyFit();

    let offset = 0;
    const total = manifest.frames.length;
    this.bitmaps = [];

    // Decode in small batches so the main thread stays responsive.
    const batch = 8;
    for (let i = 0; i < total; i += batch) {
      const end = Math.min(total, i + batch);
      const jobs: Promise<ImageBitmap>[] = [];
      for (let j = i; j < end; j++) {
        const size = manifest.frames[j];
        const slice = bytes.subarray(offset, offset + size);
        offset += size;
        const blob = new Blob([slice], { type: "image/jpeg" });
        jobs.push(createImageBitmap(blob));
      }
      const decoded = await Promise.all(jobs);
      this.bitmaps.push(...decoded);
      onProgress?.(end / total);
      await new Promise((r) => requestAnimationFrame(r));
    }

    this.ready = true;
    this.drawProgress(0);
  }

  /** progress 0..1 with soft crossfade between neighboring frames */
  setProgress(progress: number) {
    if (!this.ready || this.bitmaps.length === 0) return;
    const clamped = Math.min(1, Math.max(0, progress));
    if (Math.abs(clamped - this.lastProgress) < 0.0005) return;
    this.lastProgress = clamped;
    this.drawProgress(clamped);
  }

  private drawProgress(progress: number) {
    const max = this.bitmaps.length - 1;
    const exact = progress * max;
    const i0 = Math.floor(exact);
    const i1 = Math.min(max, i0 + 1);
    const t = exact - i0;
    const a = this.bitmaps[i0];
    const b = this.bitmaps[i1];
    if (!a) return;

    const { width, height } = this.canvas;
    this.ctx.globalAlpha = 1;
    this.ctx.drawImage(a, 0, 0, width, height);
    if (b && t > 0.01) {
      this.ctx.globalAlpha = t;
      this.ctx.drawImage(b, 0, 0, width, height);
      this.ctx.globalAlpha = 1;
    }
  }
}
