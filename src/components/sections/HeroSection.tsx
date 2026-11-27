import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { LocalTime } from "./hero/LocalTime";
import { RotatingRole } from "./hero/RotatingRole";

/** Full-viewport intro: name, rotating role, CTAs and socials over the 3D scene. */
export function HeroSection() {
  const socials = profile.socials.filter((s) => s.key === "github" || s.key === "linkedin" || s.key === "email");
  const chars = Array.from(profile.name);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <HeroCanvas />

      <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-28 pt-32 md:px-10 md:pb-32">
        <p className="hero-fade mb-6 inline-flex items-center gap-2.5 rounded-full hairline bg-surface/50 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur-md [--delay:0.1s]">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <span>
            {site.hero.available} — {profile.availability}
          </span>
        </p>

        <h1
          id="hero-heading"
          aria-label={profile.name}
          className="font-display text-[clamp(3.5rem,11vw,10rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-text"
        >
          <span aria-hidden="true" className="inline-flex overflow-hidden pb-[0.06em]">
            {chars.map((ch, i) => (
              <span key={i} className="hero-char inline-block" style={{ ["--delay" as string]: `${i * 0.06}s` }}>
                {ch}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero-fade mt-5 font-display text-[clamp(1.35rem,3vw,2.25rem)] font-medium tracking-tight text-text [--delay:0.55s]">
          <span className="text-muted">{site.hero.titlePrefix}</span> <RotatingRole roles={profile.roles} />
        </p>

        <p className="hero-fade mt-4 max-w-xl text-base text-muted md:text-lg [--delay:0.65s]">{profile.tagline}</p>

        <div className="hero-fade mt-9 flex flex-wrap items-center gap-3 [--delay:0.75s]">
          <MagneticWrap>
            <Button href="#projects" size="lg" icon={<ArrowRight className="size-4" />}>
              {site.hero.primaryCta}
            </Button>
          </MagneticWrap>
          <MagneticWrap>
            <Button href={profile.resumeUrl} download variant="outline" size="lg" icon={<Download className="size-4" />}>
              {site.hero.secondaryCta}
            </Button>
          </MagneticWrap>
        </div>

        <ul aria-label={site.hero.socialsLabel} className="hero-fade mt-8 flex gap-2 [--delay:0.85s]">
          {socials.map((s) => (
            <li key={s.key}>
              <a
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                data-cursor="link"
                className="grid size-11 place-items-center rounded-full hairline bg-surface/50 text-muted backdrop-blur-md transition-[color,transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:text-text hover:glow"
              >
                <SocialIcon name={s.key} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="hero-fade absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex [--delay:1s]"
      >
        <span className="flex h-9 w-5.5 justify-center rounded-full border border-white/25 pt-1.5">
          <span className="scroll-dot block size-1 rounded-full bg-text" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{site.hero.scroll}</span>
      </div>

      <p className="hero-fade absolute bottom-8 right-6 hidden font-mono text-xs text-muted md:right-10 md:block [--delay:1s]">
        {site.hero.locationShort} · <LocalTime timeZone={site.hero.timeZone} />
      </p>
    </section>
  );
}
