"use client";

import { useSyncExternalStore } from "react";

export interface SkillHighlight {
  category: string | null;
  skill: string | null;
}

const EMPTY: SkillHighlight = { category: null, skill: null };
let state: SkillHighlight = EMPTY;
const listeners = new Set<() => void>();

/** Tiny module store linking list hover ↔ sphere hover. */
export function setSkillHighlight(next: Partial<SkillHighlight> | null) {
  const merged = next === null ? EMPTY : { ...state, ...next };
  if (merged.category === state.category && merged.skill === state.skill) return;
  state = merged;
  listeners.forEach((l) => l());
}

export function getSkillHighlight(): SkillHighlight {
  return state;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useSkillHighlight(): SkillHighlight {
  return useSyncExternalStore(subscribe, getSkillHighlight, () => EMPTY);
}
