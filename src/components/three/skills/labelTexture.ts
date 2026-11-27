import { CanvasTexture, LinearFilter, SRGBColorSpace } from "three";

const FONT_PX = 64;
const PAD_X = 28;
const HEIGHT = 112;

/** White text label baked into a canvas texture (tinted per-sprite via material colour). */
export function makeLabelTexture(
  text: string,
  fontFamily: string,
): { texture: CanvasTexture; aspect: number } {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const font = `600 ${FONT_PX}px ${fontFamily}`;
  let width = 256;
  if (ctx) {
    ctx.font = font;
    width = Math.ceil(ctx.measureText(text).width) + PAD_X * 2;
  }
  canvas.width = width;
  canvas.height = HEIGHT;
  if (ctx) {
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 8;
    ctx.fillText(text, width / 2, HEIGHT / 2 + 2);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 4;
  return { texture, aspect: width / HEIGHT };
}

/** Soft radial glow texture for the core. */
export function makeGlowTexture(color: string): CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, color);
    g.addColorStop(0.35, `${color}66`);
    g.addColorStop(1, `${color}00`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** Fibonacci-sphere point i of n on a sphere of `radius`. */
export function fibonacciPoint(i: number, n: number, radius: number): [number, number, number] {
  const offset = 2 / n;
  const inc = Math.PI * (3 - Math.sqrt(5));
  const y = i * offset - 1 + offset / 2;
  const r = Math.sqrt(1 - y * y);
  const phi = i * inc;
  return [Math.cos(phi) * r * radius, y * radius, Math.sin(phi) * r * radius];
}
