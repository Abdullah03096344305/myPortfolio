"use client";

import { useMediaQuery } from "./useMediaQuery";

/** True when the user prefers reduced motion. `false` during SSR. */
export function useReducedMotionPref(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
