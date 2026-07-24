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
  private bitmapCache = new Map<number, ImageBitmap>();
  private lastProgress = -1;
  private ready = false;
  private sourceWidth = 1920;
  private sourceHeight = 1080;
  private decodeWidth: number | undefined;
  private drawToken = 0;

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
      ? Math.min(960, Math.max(480, Math.round(window.innerWidth * 1.5)))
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
    this.clearBitmapCache();

    onProgress?.(0.85);
    this.ready = true;
    await this.drawProgress(0);
    onProgress?.(1);
  }

  setProgress(progress: number) {
    if (!this.ready || this.frameSizes.length === 0) return;
    const clamped = Math.min(1, Math.max(0, progress));
    if (Math.abs(clamped - this.lastProgress) < 0.0005) return;
    this.lastProgress = clamped;
    void this.drawProgress(clamped);
  }

  private clearBitmapCache() {
    for (const bitmap of this.bitmapCache.values()) {
      bitmap.close();
    }
    this.bitmapCache.clear();
  }

  private evictBitmapCache(keep: number[]) {
    const keepSet = new Set(keep.filter((i) => i >= 0 && i < this.frameSizes.length));
    for (const [index, bitmap] of this.bitmapCache) {
      if (!keepSet.has(index)) {
        bitmap.close();
        this.bitmapCache.delete(index);
      }
    }
  }

  private prefetch(index: number) {
    if (index < 0 || index >= this.frameSizes.length) return;
    if (this.bitmapCache.has(index)) return;
    void this.decodeFrame(index).catch(() => undefined);
  }

  private async decodeFrame(index: number): Promise<ImageBitmap> {
    const cached = this.bitmapCache.get(index);
    if (cached) return cached;

    const offset = this.frameOffsets[index];
    const size = this.frameSizes[index];
    const slice = this.bytes.subarray(offset, offset + size);
    const blob = new Blob([slice], { type: "image/jpeg" });

    const bitmap = this.decodeWidth
      ? await createImageBitmap(blob, {
          resizeWidth: this.decodeWidth,
          resizeQuality: "medium",
        })
      : await createImageBitmap(blob);

    this.bitmapCache.set(index, bitmap);
    return bitmap;
  }

  private async drawProgress(progress: number) {
    const token = ++this.drawToken;
    const max = this.frameSizes.length - 1;
    const exact = progress * max;
    const i0 = Math.floor(exact);
    const i1 = Math.min(max, i0 + 1);
    const t = exact - i0;

    this.prefetch(i0 + 2);
    this.prefetch(i0 - 1);

    let frameA: ImageBitmap;
    let frameB: ImageBitmap | null = null;
    try {
      frameA = await this.decodeFrame(i0);
      if (t > 0.01) {
        frameB = await this.decodeFrame(i1);
      }
    } catch {
      return;
    }

    if (token !== this.drawToken) return;

    this.evictBitmapCache([i0 - 1, i0, i1, i1 + 1]);

    const { width, height } = this.canvas;
    this.ctx.globalAlpha = 1;
    this.ctx.drawImage(frameA, 0, 0, width, height);
    if (frameB && t > 0.01) {
      this.ctx.globalAlpha = t;
      this.ctx.drawImage(frameB, 0, 0, width, height);
      this.ctx.globalAlpha = 1;
    }
  }
}
