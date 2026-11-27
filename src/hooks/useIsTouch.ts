"use client";

import { useMediaQuery } from "./useMediaQuery";

/** True on coarse-pointer (touch) devices. `false` during SSR. */
export function useIsTouch(): boolean {
  return useMediaQuery("(pointer: coarse)");
}
