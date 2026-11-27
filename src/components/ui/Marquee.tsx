import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: ReactNode[];
  /** Seconds per loop. */
  speed?: number;
  reverse?: boolean;
  className?: string;
}

/** Infinite CSS marquee with edge fade; pauses on hover. Duplicate set is hidden from AT. */
export function Marquee({ items, speed = 30, reverse = false, className }: MarqueeProps) {
  return (
    <div className={cn("marquee-mask overflow-hidden", className)}>
      <div
        className="marquee-track flex w-max animate-marquee"
        style={{ ["--marquee-duration" as string]: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 gap-4 pr-4">
            {items.map((item, i) => (
              <li key={i} className="shrink-0">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
