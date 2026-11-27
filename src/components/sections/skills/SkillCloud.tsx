"use client";

import { cn } from "@/lib/utils";
import type { SphereItem } from "./skillMeta";
import { useSkillHighlight } from "./skillStore";

/** Static fallback for the sphere (no WebGL / reduced motion / tiny screens): a weighted tag cloud. */
export function SkillCloud({ items }: { items: SphereItem[] }) {
  const { category, skill } = useSkillHighlight();
  const active = category !== null || skill !== null;
  return (
    <ul className="relative flex h-full flex-wrap content-center items-center justify-center gap-x-4 gap-y-3 px-6">
      {items.map((item, i) => {
        const on = item.name === skill || item.category === category;
        const size = ["text-sm", "text-base", "text-lg", "text-xs"][i % 4];
        return (
          <li
            key={item.name}
            className={cn("font-mono font-medium transition-[color,opacity] duration-300", size)}
            style={{ color: on ? item.color : undefined, opacity: active && !on ? 0.4 : 1 }}
          >
            <span className={on ? undefined : "text-text/80"}>{item.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
