"use client";

import type { SkillGroup } from "@/data/types";
import { cn } from "@/lib/utils";
import { CATEGORY_COLORS, CATEGORY_ICONS, skillIcon } from "./skillMeta";
import { setSkillHighlight, useSkillHighlight } from "./skillStore";

/** Categorised, accessible skill list; hovering a group or tag highlights it on the sphere. */
export function SkillList({ groups, label }: { groups: SkillGroup[]; label: string }) {
  const { category, skill } = useSkillHighlight();
  const active = category !== null;

  return (
    <div role="list" aria-label={label} className="grid gap-4 sm:grid-cols-2">
      {groups.map((g) => {
        const color = CATEGORY_COLORS[g.name];
        const CatIcon = CATEGORY_ICONS[g.name];
        const on = category === g.name;
        const headingId = `skills-${g.name.replace(/[^a-z]+/gi, "-").toLowerCase()}`;
        return (
          <div
            key={g.name}
            role="listitem"
            aria-labelledby={headingId}
            onPointerEnter={() => setSkillHighlight({ category: g.name, skill: null })}
            onPointerLeave={() => setSkillHighlight(null)}
            className={cn(
              "group/cat hairline bg-surface/60 relative rounded-2xl p-5 transition-[transform,opacity,box-shadow,border-color] duration-500 ease-(--ease-out-expo)",
              on && "-translate-y-0.5",
              active && !on && "opacity-55",
            )}
            style={{
              ["--cat" as string]: color,
              borderColor: on ? `color-mix(in oklab, ${color} 45%, transparent)` : undefined,
              boxShadow: on ? `0 18px 50px -24px ${color}` : undefined,
            }}
          >
            <h3
              id={headingId}
              className="font-display text-text mb-4 flex items-center gap-2.5 text-base font-semibold"
            >
              <span
                className="grid size-8 place-items-center rounded-lg"
                style={{ background: `color-mix(in oklab, ${color} 16%, transparent)`, color }}
                aria-hidden="true"
              >
                <CatIcon className="size-4" />
              </span>
              {g.name}
              <span className="text-muted ml-auto font-mono text-xs font-normal">
                {String(g.skills.length).padStart(2, "0")}
              </span>
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.skills.map((s) => {
                const { icon: Icon, color: brand } = skillIcon(s.name);
                const lit = skill === s.name;
                return (
                  <li key={s.name}>
                    <span
                      onPointerEnter={() => setSkillHighlight({ category: g.name, skill: s.name })}
                      onPointerLeave={() => setSkillHighlight({ category: g.name, skill: null })}
                      className={cn(
                        "group/tag hairline bg-bg/50 text-muted inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs",
                        "hover:text-text transition-[transform,color,border-color,box-shadow] duration-300 hover:-translate-y-0.5",
                        lit && "text-text -translate-y-0.5",
                      )}
                      style={{
                        ["--brand" as string]: brand,
                        borderColor: lit
                          ? `color-mix(in oklab, ${color} 55%, transparent)`
                          : undefined,
                        boxShadow: lit ? `0 6px 22px -8px ${color}` : undefined,
                      }}
                    >
                      <Icon
                        aria-hidden="true"
                        className={cn(
                          "size-3.5 transition-colors duration-300 group-hover/tag:text-(--brand)",
                          lit && "text-(--brand)",
                        )}
                      />
                      {s.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
