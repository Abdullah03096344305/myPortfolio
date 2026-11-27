"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

const LenisContext = createContext<Lenis | null>(null);

/** Current Lenis instance, or `null` (reduced motion / not yet mounted). */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

/** Lenis smooth scroll synced to the GSAP ticker; disabled under reduced motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPref();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;

    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      prevent: (node) => node.closest("[data-lenis-prevent]") !== null,
    });
    window.__lenis = instance;
    // Preloader still running → stay locked until it calls `start()`.
    if (document.documentElement.dataset.intro === "pending") instance.stop();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- publishing an external instance to context
    setLenis(instance);

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      instance.scrollTo(target, { offset: hash === "#hero" ? 0 : -80 });
      history.pushState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      instance.destroy();
      if (window.__lenis === instance) delete window.__lenis;
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
