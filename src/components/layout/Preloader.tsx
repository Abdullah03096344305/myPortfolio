"use client";

import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { INTRO_STORAGE_KEY } from "@/lib/intro";

declare global {
  interface Window {
    __portfolioIntroDone?: boolean;
  }
}

/** Total time the overlay may cover the page, measured from navigation start. */
const BUDGET_MS = 3000;
/** Exit wipe length (counter → fade → panels), ms. */
const EXIT_MS = 1050;
/** Entrance (letters + counter to 86) length, ms. */
const ENTRANCE_MS = 1300;

/** Marks the intro finished; fires `portfolio:intro-done` exactly once per page load. */
function finishIntro() {
  const root = document.documentElement;
  root.dataset.intro = "done";
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    /* storage disabled */
  }
  window.__lenis?.start();
  if (window.__portfolioIntroDone) return;
  window.__portfolioIntroDone = true;
  window.dispatchEvent(new Event("portfolio:intro-done"));
}

function whenReady(capMs: number): Promise<void> {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));
  const fonts = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
  const cap = new Promise<void>((r) => setTimeout(r, capMs));
  return Promise.race([Promise.all([loaded, fonts]).then(() => undefined), cap]);
}

/** First-visit intro overlay: letter stagger + real-readiness counter, then a split-panel wipe. */
export function Preloader() {
  const scope = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);
  const letters = Array.from(profile.name.toUpperCase());

  useGSAP(
    () => {
      const root = document.documentElement;
      if (root.dataset.intro !== "pending") {
        finishIntro();
        setGone(true);
        return;
      }
      window.__lenis?.stop();

      let finished = false;
      const end = () => {
        if (finished) return;
        finished = true;
        finishIntro();
        setGone(true);
      };
      // Budget from navigation start, so a slow hydration eats into the intro, not the visitor's time.
      const remaining = BUDGET_MS - performance.now();
      if (remaining < 400) {
        // Hydrated too late to animate anything meaningful (CSS failsafe is already fading it).
        end();
        return;
      }
      const hardCap = setTimeout(end, remaining + 150);
      // Too late for the full show → skip the entrance and wipe straight away.
      const short = remaining < ENTRANCE_MS + EXIT_MS;

      const progress = { v: 0 };
      const render = () => {
        if (counter.current) counter.current.textContent = String(Math.round(progress.v)).padStart(3, "0");
      };

      // Inline translateY(110%) hides letters pre-hydration; hand the transform over to GSAP.
      gsap.set("[data-pl-letter]", { y: 0, yPercent: 110 });
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .to(progress, { v: 86, duration: 1.3, ease: "power2.out", onUpdate: render }, 0)
        .to("[data-pl-letter]", { yPercent: 0, duration: 0.8, stagger: 0.06 }, 0.1)
        .to("[data-pl-sub]", { opacity: 1, y: 0, duration: 0.6 }, 0.75);

      let exit: gsap.core.Timeline | undefined;
      let cancelled = false;
      if (short) intro.progress(1);
      const readyCap = Math.max(0, remaining - EXIT_MS);
      whenReady(readyCap).then(() => {
        if (cancelled) return;
        // Wait for the entrance to land (when there's time for it), then wipe out.
        const wait = short ? 0 : Math.min(Math.max(0, intro.duration() - intro.time()), Math.max(0, (BUDGET_MS - performance.now() - EXIT_MS) / 1000));
        exit = gsap.timeline({ delay: wait, onComplete: end, defaults: { ease: "power3.inOut" } });
        exit
          .to(progress, { v: 100, duration: 0.25, ease: "power2.out", onUpdate: render })
          .to("[data-pl-content]", { opacity: 0, y: -16, duration: 0.3, ease: "power2.in" })
          .to("[data-pl-top]", { yPercent: -100, duration: 0.65 }, "<0.1")
          .to("[data-pl-bottom]", { yPercent: 100, duration: 0.65 }, "<")
          .add(() => {
            // Let the page become interactive while the panels finish moving.
            root.dataset.intro = "done";
            window.__lenis?.start();
          }, "<0.15");
        // Squeeze the wipe into whatever budget is left.
        const left = BUDGET_MS - performance.now() - wait * 1000;
        if (left < EXIT_MS) exit.timeScale(EXIT_MS / Math.max(left, 300));
      });

      return () => {
        cancelled = true;
        clearTimeout(hardCap);
        exit?.kill();
      };
    },
    { scope },
  );

  if (gone) return null;

  return (
    <>
      <div
        ref={scope}
        id="preloader"
        aria-hidden="true"
        // Inline so the overlay paints with the very first HTML, before any CSS chunk loads.
        style={{ position: "fixed", inset: 0, zIndex: 300, pointerEvents: "none" }}
      >
        <div data-pl-top className="absolute inset-x-0 top-0 h-1/2 bg-bg will-change-transform" style={{ background: "#07070B" }} />
        <div data-pl-bottom className="absolute inset-x-0 bottom-0 h-1/2 bg-bg will-change-transform" style={{ background: "#07070B" }} />

        <div data-pl-content className="absolute inset-0 flex flex-col items-center justify-center px-6 text-text">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-accent), transparent 65%)" }}
          />
          <p className="relative flex overflow-hidden font-display text-[clamp(2.75rem,10vw,8rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
            {letters.map((ch, i) => (
              <span key={i} data-pl-letter className="inline-block" style={{ transform: "translateY(110%)" }}>
                {ch}
              </span>
            ))}
          </p>
          <p
            data-pl-sub
            className="relative mt-4 font-mono text-xs uppercase tracking-[0.35em] text-muted md:text-sm"
            style={{ opacity: 0, transform: "translateY(10px)" }}
          >
            {profile.title}
          </p>

          <span className="absolute bottom-6 right-6 font-mono text-sm tabular-nums text-muted md:bottom-10 md:right-10 md:text-base">
            <span ref={counter}>000</span>
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 h-px w-24 bg-gradient-to-r from-accent to-accent-2 md:bottom-10 md:left-10"
          />
        </div>
      </div>
      <p role="status" className="sr-only">
        {site.preloader.loading}
      </p>
    </>
  );
}
