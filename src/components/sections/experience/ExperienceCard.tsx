"use client";

import Image from "next/image";
import { Calendar, ChevronDown, MapPin } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Experience } from "@/data/types";
import { site } from "@/data/site";
import { ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import { TiltCard } from "@/components/ui/TiltCard";
import { splitMetrics, toDateTime, toLabel } from "./format";

const copy = site.experience;

/** One timeline entry card: header, highlights (collapsible on mobile), tech tags. */
export function ExperienceCard({ item, current }: { item: Experience; current: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const first = useRef(true);
  const hasMore = item.highlights.length > 1;

  // Card height changes on mobile when expanded → recompute trigger positions.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ScrollTrigger.refresh();
  }, [expanded]);

  return (
    <TiltCard
      max={6}
      spotlight={current ? "#7C5CFF" : "#22D3EE"}
      className={cn(
        "bg-surface/60 backdrop-blur-xl",
        current &&
          "border-accent/30 shadow-[0_0_0_1px_rgba(124,92,255,0.25),0_20px_60px_-25px_rgba(124,92,255,0.7)]",
      )}
    >
      {/* gradient border on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-signature p-px opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
        }}
      />

      <article className="relative p-6 md:p-8" aria-labelledby={`${listId}-title`}>
        <header className="flex items-start gap-4">
          {item.logo ? (
            <Image
              src={item.logo}
              alt=""
              width={44}
              height={44}
              unoptimized
              className="size-11 shrink-0 rounded-xl hairline bg-elevated object-contain p-2"
            />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-signature font-display text-lg font-semibold text-white"
            >
              {item.company.charAt(0)}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 id={`${listId}-title`} className="font-display text-xl font-semibold tracking-tight text-text md:text-2xl">
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" data-cursor="link" className="hover:text-gradient">
                    {item.company}
                  </a>
                ) : (
                  item.company
                )}
              </h3>
              {current && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <span className="relative flex size-1.5" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                  </span>
                  {copy.now}
                </span>
              )}
            </div>
            <p className="mt-1 text-text/90">
              {item.role}{" "}
              <span
                className={cn(
                  "ml-1 inline-block rounded-full px-2 py-0.5 align-middle font-mono text-[11px]",
                  item.type === "Full-time" ? "bg-accent/15 text-accent" : "hairline text-muted",
                )}
              >
                {item.type}
              </span>
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5" aria-hidden="true" />
                <time dateTime={toDateTime(item.start)}>{toLabel(item.start)}</time>
                <span aria-hidden="true">—</span>
                {item.end === "Present" ? (
                  <span className="text-text">{copy.present}</span>
                ) : (
                  <time dateTime={toDateTime(item.end)}>{toLabel(item.end)}</time>
                )}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {item.location}
              </span>
            </p>
          </div>
        </header>

        <p className="mt-5 text-muted">{item.summary}</p>

        <ul id={listId} className="mt-4 space-y-2.5">
          {item.highlights.map((h, i) => (
            <li
              key={i}
              className={cn("exp-hl flex gap-2.5 text-[0.95rem] text-text/85", i > 0 && !expanded && "hidden md:flex")}
            >
              <span aria-hidden="true" className="mt-px shrink-0 text-accent-2">
                ▹
              </span>
              <span>
                {splitMetrics(h).map((p, j) =>
                  p.metric ? (
                    <strong key={j} className="text-gradient font-semibold">
                      {p.text}
                    </strong>
                  ) : (
                    <span key={j}>{p.text}</span>
                  ),
                )}
              </span>
            </li>
          ))}
        </ul>

        {hasMore && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-accent-2 md:hidden"
          >
            {expanded ? copy.less : copy.more}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5 transition-transform duration-300", expanded && "rotate-180")}
            />
          </button>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {item.tech.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
      </article>
    </TiltCard>
  );
}
