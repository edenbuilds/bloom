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
  private sourceWidth = 1920;
  private sourceHeight = 1080;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) throw new Error("Canvas unsupported");
    this.canvas = canvas;
    this.ctx = ctx;
    this.updateLayout();
  }

  get isReady() {
    return this.ready;
  }

  get frameCount() {
    return this.bitmaps.length;
  }

  /**
   * Position the canvas with CSS dimensions on resize only.
   * The bitmap stays at native resolution; the browser GPU-scales it.
   * More reliable than object-fit on <canvas>, which Safari often ignores.
   */
  updateLayout() {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const imgW = this.sourceWidth;
    const imgH = this.sourceHeight;
    const imgAspect = imgW / imgH;
    const viewAspect = vw / vh;
    const useContain = vw <= 768 || viewAspect < 0.85;

    let dw: number;
    let dh: number;
    let dx: number;
    let dy: number;

    if (useContain) {
      if (viewAspect > imgAspect) {
        dh = vh;
        dw = dh * imgAspect;
      } else {
        dw = vw;
        dh = dw / imgAspect;
      }
      dx = (vw - dw) / 2;
      dy = (vh - dh) / 2;
    } else {
      const scale = Math.max(vw / imgW, vh / imgH);
      dw = imgW * scale;
      dh = imgH * scale;
      dx = (vw - dw) * 0.5;
      dy = (vh - dh) * 0.38;
    }

    this.canvas.style.left = `${dx}px`;
    this.canvas.style.top = `${dy}px`;
    this.canvas.style.width = `${dw}px`;
    this.canvas.style.height = `${dh}px`;
  }

  async drawPoster(url: string) {
    const img = new Image();
    img.src = url;
    await img.decode();
    this.sourceWidth = img.naturalWidth || 1920;
    this.sourceHeight = img.naturalHeight || 1080;
    this.canvas.width = this.sourceWidth;
    this.canvas.height = this.sourceHeight;
    this.updateLayout();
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

    this.sourceWidth = manifest.width;
    this.sourceHeight = manifest.height;
    this.canvas.width = manifest.width;
    this.canvas.height = manifest.height;
    this.updateLayout();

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
