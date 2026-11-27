"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useInViewport } from "@/hooks/useInViewport";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { HeroPoster } from "./hero/HeroPoster";
import type { ProgressRef } from "./hero/types";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <HeroPoster /> });

const noop = () => () => {};

/** Client wrapper: picks the WebGL scene or the static poster, drives scroll progress and off-screen pausing. */
export function HeroCanvas() {
  const wrap = useRef<HTMLDivElement>(null);
  const [progress] = useState<ProgressRef>(() => ({ current: 0 }));
  const webgl = useWebGLSupport();
  const reduced = useReducedMotionPref();
  const isTouch = useIsTouch();
  const narrow = useMediaQuery("(max-width: 767px)");
  const inView = useInViewport(wrap, "100px");
  const heroEl = useSyncExternalStore(
    noop,
    () => document.getElementById("hero") ?? undefined,
    () => undefined,
  );

  const showScene = webgl === true && !reduced;

  useGSAP(
    () => {
      const hero = wrap.current?.closest("section");
      if (reduced || !wrap.current || !hero) return;
      const st = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
        },
      });
      const fade = gsap.to(wrap.current, {
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
      return () => {
        st.kill();
        fade.scrollTrigger?.kill();
        fade.kill();
      };
    },
    { scope: wrap, dependencies: [reduced] },
  );

  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0 -z-10 md:left-[20%]">
      {showScene ? (
        <HeroScene progress={progress} paused={!inView} lite={isTouch || narrow} eventSource={heroEl} />
      ) : (
        <HeroPoster />
      )}
    </div>
  );
}
