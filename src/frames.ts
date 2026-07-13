export type Manifest = {
  v: number;
  width: number;
  height: number;
  scrollLength: number;
  frames: number[];
};

type DrawRect = {
  dx: number;
  dy: number;
  dw: number;
  dh: number;
};

export class FramePlayer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bitmaps: ImageBitmap[] = [];
  private poster: ImageBitmap | null = null;
  private lastProgress = -1;
  private currentProgress = 0;
  private ready = false;
  private sourceWidth = 1920;
  private sourceHeight = 1080;
  private drawRect: DrawRect = { dx: 0, dy: 0, dw: 0, dh: 0 };
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) throw new Error("Canvas unsupported");
    this.canvas = canvas;
    this.ctx = ctx;
    this.resize();
  }

  get isReady() {
    return this.ready;
  }

  get frameCount() {
    return this.bitmaps.length;
  }

  /** Keep the bloom framed inside the viewport on phones and tight layouts. */
  resize() {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.round(vw * this.dpr);
    this.canvas.height = Math.round(vh * this.dpr);
    this.canvas.style.width = `${vw}px`;
    this.canvas.style.height = `${vh}px`;

    this.drawRect = this.computeDrawRect(vw, vh);
    this.lastProgress = -1;

    if (this.ready) {
      this.drawProgress(this.currentProgress);
    } else if (this.poster) {
      this.drawBitmap(this.poster);
    } else {
      this.fillBackground();
    }
  }

  private computeDrawRect(vw: number, vh: number): DrawRect {
    const imgW = this.sourceWidth;
    const imgH = this.sourceHeight;
    const viewAspect = vw / vh;

    // Portrait phones and narrow layouts: fit the whole flower in view.
    const useContain = vw <= 768 || viewAspect < 0.85;

    if (useContain) {
      const scale = Math.min(vw / imgW, vh / imgH);
      const dw = imgW * scale;
      const dh = imgH * scale;
      return {
        dx: (vw - dw) * 0.5,
        dy: (vh - dh) * 0.5,
        dw,
        dh,
      };
    }

    // Desktop / landscape: cinematic crop anchored on the flower head.
    const scale = Math.max(vw / imgW, vh / imgH);
    const dw = imgW * scale;
    const dh = imgH * scale;
    const focalX = 0.5;
    const focalY = 0.38;
    return {
      dx: (vw - dw) * focalX,
      dy: (vh - dh) * focalY,
      dw,
      dh,
    };
  }

  private fillBackground() {
    const { width, height } = this.canvas;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.fillStyle = "#05070a";
    this.ctx.fillRect(0, 0, width, height);
  }

  private drawBitmap(bitmap: ImageBitmap) {
    const { dx, dy, dw, dh } = this.drawRect;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.fillStyle = "#05070a";
    this.ctx.fillRect(0, 0, this.canvas.width / this.dpr, this.canvas.height / this.dpr);
    this.ctx.drawImage(bitmap, dx, dy, dw, dh);
  }

  async drawPoster(url: string) {
    const img = new Image();
    img.src = url;
    await img.decode();
    this.sourceWidth = img.naturalWidth || 1920;
    this.sourceHeight = img.naturalHeight || 1080;
    this.resize();
    this.poster?.close();
    this.poster = await createImageBitmap(img);
    this.drawBitmap(this.poster);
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
    this.resize();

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

    this.poster?.close();
    this.poster = null;
    this.ready = true;
    this.drawProgress(0);
  }

  /** progress 0..1 with soft crossfade between neighboring frames */
  setProgress(progress: number) {
    if (!this.ready || this.bitmaps.length === 0) return;
    const clamped = Math.min(1, Math.max(0, progress));
    this.currentProgress = clamped;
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

    const { dx, dy, dw, dh } = this.drawRect;
    const vw = this.canvas.width / this.dpr;
    const vh = this.canvas.height / this.dpr;

    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.fillStyle = "#05070a";
    this.ctx.fillRect(0, 0, vw, vh);

    this.ctx.globalAlpha = 1;
    this.ctx.drawImage(a, dx, dy, dw, dh);
    if (b && t > 0.01) {
      this.ctx.globalAlpha = t;
      this.ctx.drawImage(b, dx, dy, dw, dh);
      this.ctx.globalAlpha = 1;
    }
  }
}
