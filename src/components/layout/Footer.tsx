"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { scrollToId } from "@/lib/scroll";

/** Site footer: closing line, socials with tooltips, credits and a magnetic back-to-top button. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-20 md:px-10 md:pt-28">
        <p
          aria-hidden="true"
          className="select-none bg-gradient-to-b from-white/25 to-white/0 bg-clip-text font-display text-[clamp(2.5rem,9vw,7.5rem)] font-semibold leading-none tracking-tighter text-transparent"
        >
          {site.footer.headline}
        </p>

        <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <ul className="flex gap-3">
            {profile.socials.map((s) => (
              <li key={s.key} className="group relative">
                <a
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  data-cursor="link"
                  className="grid size-11 place-items-center rounded-full hairline bg-surface text-muted transition-[color,transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:text-text hover:glow"
                >
                  <SocialIcon name={s.key} />
                </a>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-elevated px-2 py-1 font-mono text-[11px] text-text opacity-0 transition-[opacity,translate] duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {s.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-end justify-between gap-8 md:gap-12">
            <div className="font-mono text-xs leading-relaxed text-muted">
              <p>
                © {year} {profile.fullName}
              </p>
              <p>{site.footer.builtWith}</p>
            </div>
            <MagneticWrap strength={0.5}>
              <button
                type="button"
                onClick={() => scrollToId("hero")}
                aria-label={site.footer.backToTop}
                data-cursor="link"
                className="grid size-14 place-items-center rounded-full hairline bg-surface text-text transition-[box-shadow,border-color] duration-300 hover:border-accent/60 hover:glow"
              >
                <ArrowUp className="size-5" aria-hidden="true" />
              </button>
            </MagneticWrap>
          </div>
        </div>
      </div>
    </footer>
  );
}
