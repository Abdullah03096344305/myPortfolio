"use client";

import { ArrowUpRight, RotateCw } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Certification } from "@/data/types";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import styles from "./education.module.css";

interface CertCardProps {
  cert: Certification;
  logo: ReactNode;
  details?: string;
}

const face = "rounded-2xl hairline bg-surface p-5 md:p-6";

/** 3D flip card: front = issuer + name, back = what it covers. Flips on hover, keyboard focus or tap. */
export function CertCard({ cert, logo, details }: CertCardProps) {
  const [flipped, setFlipped] = useState(false);
  const id = `cert-${cert.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <li className={styles.flip} data-flipped={flipped} data-cursor="link">
      <div className={styles.inner}>
        {/* Front */}
        <div className={cn(styles.face, styles.front, face, "flex items-center gap-4")}>
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-xl bg-elevated font-mono text-sm font-semibold text-text hairline"
          >
            {logo}
          </span>
          <div className="min-w-0">
            <h4 id={`${id}-title`} className="font-display text-lg font-semibold leading-tight text-text">
              {cert.name}
            </h4>
            <p className="mt-1 font-mono text-xs text-muted">
              {cert.issuer}
              {cert.year && ` · ${cert.year}`}
            </p>
          </div>
          <RotateCw aria-hidden="true" className={cn(styles.hint, "ml-auto size-4 shrink-0 text-muted/60")} />
        </div>

        {/* Back — readable by AT without flipping */}
        <div
          className={cn(
            styles.face,
            styles.back,
            face,
            "flex flex-col justify-center gap-3 bg-elevated",
            "shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-accent)_35%,transparent),0_16px_50px_-20px_var(--color-accent)]",
          )}
        >
          {details && <p className="text-sm leading-relaxed text-text/90">{details}</p>}
          {cert.url && (
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex w-fit items-center gap-1 font-mono text-xs text-accent-2 hover:underline"
            >
              {site.education.verify}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Tap / keyboard toggle */}
      <button
        type="button"
        aria-pressed={flipped}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-hint`}
        onClick={() => setFlipped((f) => !f)}
        className={cn(styles.toggle, "absolute inset-0 rounded-2xl focus-visible:outline-offset-4",
          // Mouse users flip on hover; let clicks reach the "Verify" link. Tapped-open cards also release it.
          "[@media(hover:hover)_and_(pointer:fine)]:pointer-events-none",
          cert.url && flipped && "pointer-events-none",
        )}
      >
        <span id={`${id}-hint`} className="sr-only">
          {site.education.flipHint}
        </span>
      </button>
    </li>
  );
}
