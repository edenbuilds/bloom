export type Manifest = {
  v: number;
  width: number;
  height: number;
  scrollLength: number;
  frames: number[];
};

function isMobileLayout() {
  const vw = Math.max(1, window.innerWidth);
  const vh = Math.max(1, window.innerHeight);
  return vw <= 768 || vw / vh < 0.85;
}

export class FramePlayer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bytes = new Uint8Array();
  private frameSizes: number[] = [];
  private frameOffsets: number[] = [];
  private bitmaps: (ImageBitmap | null)[] = [];
  private decodeJobs = new Map<number, Promise<ImageBitmap>>();
  private lastProgress = -1;
  private ready = false;
  private sourceWidth = 1920;
  private sourceHeight = 1080;
  private decodeWidth: number | undefined;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: !isMobileLayout(),
    });
    if (!ctx) throw new Error("Canvas unsupported");
    this.canvas = canvas;
    this.ctx = ctx;
    this.updateLayout();
  }

  get isReady() {
    return this.ready;
  }

  get frameCount() {
    return this.frameSizes.length;
  }

  updateLayout() {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const imgW = this.sourceWidth;
    const imgH = this.sourceHeight;
    const imgAspect = imgW / imgH;
    const viewAspect = vw / vh;
    const useContain = isMobileLayout();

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
    if (this.ready) return;
    const img = new Image();
    img.src = url;
    await img.decode();
    if (this.ready) return;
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
    onProgress?.(0.02);
    const manifestRes = await fetch(manifestUrl);
    if (!manifestRes.ok) {
      throw new Error("Could not load the tulip manifest.");
    }

    const manifest = (await manifestRes.json()) as Manifest;
    onProgress?.(0.08);

    const binRes = await fetch(framesUrl);
    if (!binRes.ok) {
      throw new Error("Could not load the tulip frames.");
    }

    const buffer = await binRes.arrayBuffer();
    onProgress?.(0.55);

    this.bytes = new Uint8Array(buffer);
    this.sourceWidth = manifest.width;
    this.sourceHeight = manifest.height;
    this.decodeWidth = isMobileLayout()
      ? Math.min(1280, Math.max(720, Math.round(window.innerWidth * 2)))
      : undefined;

    this.frameSizes = manifest.frames;
    this.frameOffsets = [];
    let offset = 0;
    for (const size of manifest.frames) {
      this.frameOffsets.push(offset);
      offset += size;
    }

    this.canvas.width = manifest.width;
    this.canvas.height = manifest.height;
    this.updateLayout();
    this.clearBitmaps();

    this.bitmaps = new Array(this.frameSizes.length).fill(null);
    this.ready = true;
    onProgress?.(0.7);

    await this.ensureFrame(0);
    this.drawProgress(0);
    onProgress?.(1);

    void this.decodeAllInBackground();
  }

  /** Warm the cache around the current bloom position for smooth scrubbing. */
  warmAround(progress: number) {
    const max = this.frameSizes.length - 1;
    const center = Math.round(progress * max);
    for (let i = center - 3; i <= center + 6; i++) {
      this.prefetch(i);
    }
  }

  setProgress(progress: number) {
    if (!this.ready || this.frameSizes.length === 0) return;
    const clamped = Math.min(1, Math.max(0, progress));
    if (Math.abs(clamped - this.lastProgress) < 0.0002) return;
    this.lastProgress = clamped;
    this.warmAround(clamped);
    this.drawProgress(clamped);
  }

  private clearBitmaps() {
    for (const bitmap of this.bitmaps) {
      bitmap?.close();
    }
    this.bitmaps = [];
    this.decodeJobs.clear();
  }

  private prefetch(index: number) {
    if (index < 0 || index >= this.frameSizes.length) return;
    if (this.bitmaps[index] || this.decodeJobs.has(index)) return;
    void this.ensureFrame(index).catch(() => undefined);
  }

  private async ensureFrame(index: number): Promise<ImageBitmap> {
    const existing = this.bitmaps[index];
    if (existing) return existing;

    const pending = this.decodeJobs.get(index);
    if (pending) return pending;

    const job = this.decodeFrame(index).finally(() => {
      this.decodeJobs.delete(index);
    });
    this.decodeJobs.set(index, job);
    return job;
  }

  private async decodeFrame(index: number): Promise<ImageBitmap> {
    const offset = this.frameOffsets[index];
    const size = this.frameSizes[index];
    const slice = this.bytes.subarray(offset, offset + size);
    const blob = new Blob([slice], { type: "image/jpeg" });

    const bitmap = this.decodeWidth
      ? await createImageBitmap(blob, {
          resizeWidth: this.decodeWidth,
          resizeQuality: "high",
        })
      : await createImageBitmap(blob);

    this.bitmaps[index] = bitmap;
    return bitmap;
  }

  private async decodeAllInBackground() {
    const batch = isMobileLayout() ? 4 : 8;
    for (let i = 0; i < this.frameSizes.length; i++) {
      if (!this.bitmaps[i]) {
        await this.ensureFrame(i);
      }
      if (i % batch === 0) {
        await new Promise((r) => requestAnimationFrame(r));
      }
    }
  }

  private drawProgress(progress: number) {
    const max = this.frameSizes.length - 1;
    const exact = progress * max;
    const i0 = Math.floor(exact);
    const i1 = Math.min(max, i0 + 1);
    const t = exact - i0;

    const frameA = this.bitmaps[i0];
    const frameB = this.bitmaps[i1];
    if (!frameA) {
      void this.ensureFrame(i0).then(() => {
        if (Math.abs(this.lastProgress - progress) < 0.02) {
          this.drawProgress(progress);
        }
      });
      return;
    }

    const { width, height } = this.canvas;
    this.ctx.globalAlpha = 1;
    this.ctx.drawImage(frameA, 0, 0, width, height);

    if (frameB && t > 0.01) {
      this.ctx.globalAlpha = t;
      this.ctx.drawImage(frameB, 0, 0, width, height);
      this.ctx.globalAlpha = 1;
    } else if (t > 0.01) {
      this.prefetch(i1);
    }
  }
}
