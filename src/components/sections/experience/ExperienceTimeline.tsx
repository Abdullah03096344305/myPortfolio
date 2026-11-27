"use client";

import { useRef } from "react";
import type { Experience } from "@/data/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ExperienceCard } from "./ExperienceCard";

/** Vertical timeline: scroll-scrubbed line + travelling head, nodes that light up, cards sliding in from their side. */
export function ExperienceTimeline({ items }: { items: Experience[] }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const list = root.querySelector<HTMLOListElement>("ol");
      const fill = root.querySelector<HTMLElement>("[data-line-fill]");
      const head = root.querySelector<HTMLElement>("[data-line-head]");
      const track = root.querySelector<HTMLElement>("[data-line]");
      const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", root);
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      if (!list || !fill || !head || !track) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        nodes.forEach((n) => (n.dataset.active = "true"));
        return () => nodes.forEach((n) => delete n.dataset.active);
      });

      mm.add(
        { desktop: "(min-width: 768px)", motion: "(prefers-reduced-motion: no-preference)" },
        (ctx) => {
          const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };
          if (!motion) return;

          const scrub = { trigger: list, start: "top 70%", end: "bottom 70%", scrub: 0.4 };
          gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrub });
          gsap.set(head, { autoAlpha: 1 });
          gsap.fromTo(
            head,
            { y: 0 },
            { y: () => track.offsetHeight, ease: "none", scrollTrigger: { ...scrub, invalidateOnRefresh: true } },
          );

          nodes.forEach((node) => {
            ScrollTrigger.create({
              trigger: node,
              start: "top 70%",
              onEnter: () => (node.dataset.active = "true"),
              onLeaveBack: () => delete node.dataset.active,
            });
          });

          cards.forEach((card) => {
            const side = card.dataset.side === "left" && desktop ? -1 : 1;
            const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%", once: true } });
            tl.from(card, { x: 60 * side, autoAlpha: 0, duration: 0.9, ease: "power3.out" }).from(
              card.querySelectorAll(".exp-hl"),
              { y: 12, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.08, clearProps: "all" },
              "-=0.5",
            );
          });

          return () => nodes.forEach((n) => delete n.dataset.active);
        },
      );

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className="relative">
      {/* line: fully drawn without JS / under reduced motion; GSAP scrubs it otherwise */}
      <div data-line aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-border md:left-1/2">
        <div
          data-line-fill
          className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-accent-2 to-accent/30 shadow-[0_0_12px_rgba(124,92,255,0.6)]"
        />
        <div
          data-line-head
          className="invisible absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-signature opacity-0 shadow-[0_0_0_4px_rgba(34,211,238,0.15),0_0_24px_6px_rgba(124,92,255,0.7)]"
        />
      </div>

      <ol className="relative space-y-12 md:space-y-20">
        {items.map((item, i) => {
          const left = i % 2 === 0;
          const current = item.end === "Present";
          return (
            <li key={`${item.company}-${item.start}`} className="relative md:grid md:grid-cols-2 md:gap-x-16">
              {/* node */}
              <span
                data-node
                aria-hidden="true"
                className="group/node absolute left-4 top-9 z-10 grid size-4 -translate-x-1/2 place-items-center md:left-1/2"
              >
                <span className="absolute inset-0 rounded-full border border-accent opacity-0 group-data-[active=true]/node:animate-ping group-data-[active=true]/node:opacity-60" />
                <span
                  className={cn(
                    "size-4 rounded-full border-2 border-border bg-bg transition-[background-color,border-color,box-shadow] duration-500",
                    "group-data-[active=true]/node:border-accent-2 group-data-[active=true]/node:bg-accent group-data-[active=true]/node:shadow-[0_0_16px_rgba(124,92,255,0.8)]",
                  )}
                />
              </span>

              <div
                data-card
                data-side={left ? "left" : "right"}
                className={cn("pl-12 md:pl-0", left ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4")}
              >
                <ExperienceCard item={item} current={current} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
