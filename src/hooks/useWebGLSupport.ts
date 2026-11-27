"use client";

import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

function detect(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    // Software renderers (SwiftShader, llvmpipe) fail this check → posters instead of a
    // multi-second main-thread stall while shaders compile on the CPU.
    const opts: WebGLContextAttributes = { failIfMajorPerformanceCaveat: true };
    cached = Boolean(canvas.getContext("webgl2", opts) || canvas.getContext("webgl", opts));
  } catch {
    cached = false;
  }
  return cached;
}

const noopSubscribe = () => () => {};

/** `null` during SSR, then whether hardware-accelerated WebGL (2 or 1) is available. */
export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore<boolean | null>(noopSubscribe, detect, () => null);
}
