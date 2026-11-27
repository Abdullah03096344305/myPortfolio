import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortraitCard } from "./about/PortraitCard";
import { WordReveal } from "./about/WordReveal";

/** Resolved at build time: falls back to the monogram card when the photo isn't in /public. */
const photo = profile.photo && existsSync(path.join(process.cwd(), "public", profile.photo)) ? profile.photo : undefined;

/** Portrait + story with scroll-lit copy, quick facts, stat counters and CTAs. */
export function AboutSection() {
  const copy = site.about;
  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <SectionHeading id="about" index={copy.index} eyebrow={copy.eyebrow} title={copy.title} />

      <div className="grid gap-16 md:grid-cols-12 md:gap-12 lg:gap-16">
        <Reveal className="px-4 md:col-span-5 md:px-0">
          <div className="md:sticky md:top-28">
            <PortraitCard photo={photo} alt={copy.photoAlt} monogram={site.monogram} badges={copy.badges} />
          </div>
        </Reveal>

        <div className="md:col-span-7">
          <WordReveal paragraphs={profile.about} />

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs text-muted md:text-sm">
            {copy.facts.map((f) => (
              <li key={f.label} className="flex items-center gap-2">
                <span aria-hidden="true">{f.icon}</span>
                {f.label}
              </li>
            ))}
          </ul>

          <h3 className="sr-only">{copy.statsLabel}</h3>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl hairline bg-border lg:grid-cols-4">
            {profile.stats.map((s) => (
              <div
                key={s.label}
                className="group relative flex flex-col-reverse gap-2 bg-surface p-5 transition-[transform,box-shadow,background-color] duration-500 ease-(--ease-out-expo) hover:z-10 hover:-translate-y-1 hover:bg-elevated hover:glow md:p-6"
              >
                <dt className="text-xs leading-snug text-muted md:text-sm">{s.label}</dt>
                <dd className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-none tracking-tight">
                  <Counter value={s.value} suffix={s.suffix} className="text-gradient" />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <MagneticWrap>
              <Button href={profile.resumeUrl} download icon={<Download className="size-4" />}>
                {copy.resumeCta}
              </Button>
            </MagneticWrap>
            <MagneticWrap>
              <Button href="#contact" variant="outline" icon={<ArrowRight className="size-4" />}>
                {copy.contactCta}
              </Button>
            </MagneticWrap>
          </div>
        </div>
      </div>
    </section>
  );
}
