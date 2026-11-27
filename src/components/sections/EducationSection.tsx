import { GraduationCap, MapPin, Users } from "lucide-react";
import type { ReactNode } from "react";
import { SiGoogle, SiHackerrank } from "react-icons/si";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { CertCard } from "./education/CertCard";
import { StudyProgress } from "./education/StudyProgress";
import styles from "./education/education.module.css";

const issuerLogos: Record<string, ReactNode> = {
  Google: <SiGoogle className="size-5 text-[#4285F4]" />,
  HackerRank: <SiHackerrank className="size-5 text-[#2EC866]" />,
};

const initials = (name: string, max = 3) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, max)
    .toUpperCase();

/** First word of an org name, e.g. "MLSA", "GDG", "ACM". */
const badge = (org: string) => org.split(/\s+/)[0].slice(0, 4).toUpperCase();

const groupLabel = "mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted";

/** Bento grid: degree, flip-card certifications, leadership & community + org marquee. */
export function EducationSection() {
  const copy = site.education;
  const [edu] = profile.education;
  const orgs = profile.leadership.map((l) => l.org);
  // Short list → repeat so one marquee loop spans wide screens.
  const orgNames = [...orgs, ...orgs];

  return (
    <section id="education" aria-labelledby="education-heading" className="section">
      <SectionHeading id="education" index={copy.index} eyebrow={copy.eyebrow} title={copy.title} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 1. Education */}
        {edu && (
          <Reveal className="lg:col-span-7">
            <h3 className={groupLabel}>
              <GraduationCap aria-hidden="true" className="size-3.5 text-accent" />
              {copy.educationLabel}
            </h3>
            <TiltCard max={6} className="min-h-[22rem]">
              <div aria-hidden="true" className={styles.grid} />
              <div aria-hidden="true" className={styles.sweep} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full opacity-30 blur-3xl"
                style={{ background: "radial-gradient(circle, var(--color-accent), transparent 65%)" }}
              />
              <div className="relative flex h-full flex-col gap-8 p-6 md:p-9">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-signature font-display text-lg font-bold tracking-tight text-white shadow-[0_10px_40px_-10px_var(--color-accent)]"
                  >
                    {copy.schoolInitials || initials(edu.school)}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display text-[clamp(1.35rem,2.6vw,2rem)] font-semibold leading-tight text-text">
                      {edu.degree}
                    </h4>
                    <p className="mt-2 text-muted">{edu.school}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted">
                  <span>
                    <time dateTime={edu.start}>{edu.start}</time> – <time dateTime={edu.end}>{edu.end}</time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-3.5" />
                    {edu.location}
                  </span>
                </div>

                {edu.notes && edu.notes.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {edu.notes.map((n) => (
                      <li key={n} className="rounded-full hairline bg-surface/70 px-3 py-1 text-sm text-text/85 backdrop-blur-sm">
                        {n}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto">
                  <StudyProgress start={edu.start} end={edu.end} />
                </div>
              </div>
            </TiltCard>
          </Reveal>
        )}

        {/* 2. Certifications */}
        <Reveal className="flex flex-col lg:col-span-5" delay={0.08}>
          <h3 className={groupLabel}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-2" />
            {copy.certificationsLabel}
          </h3>
          <ul className="flex flex-1 flex-col gap-4">
            {profile.certifications.map((cert) => (
              <CertCard
                key={cert.name}
                cert={cert}
                details={copy.certDetails[cert.name]}
                logo={issuerLogos[cert.issuer] ?? initials(cert.issuer, 2)}
              />
            ))}
          </ul>
        </Reveal>

        {/* 3. Leadership & community */}
        <div className="lg:col-span-12">
          <h3 className={`${groupLabel} mt-6`}>
            <Users aria-hidden="true" className="size-3.5 text-accent-3" />
            {copy.leadershipLabel}
          </h3>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {profile.leadership.map((l, i) => {
              const highlighted = /year/i.test(l.role);
              return (
                <Reveal as="li" key={l.org} delay={i * 0.08}>
                  <TiltCard max={6} spotlight={highlighted ? "#F472B6" : undefined} className="p-6 md:p-7">
                    <article className="flex h-full flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="grid h-11 min-w-11 place-items-center rounded-xl bg-elevated px-2 font-mono text-xs font-semibold text-text hairline"
                        >
                          {badge(l.org)}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-lg font-semibold leading-tight text-text">{l.org}</h4>
                          <p className="font-mono text-xs text-muted">{l.role}</p>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-muted">{l.description}</p>
                      {highlighted && (
                        <p className="mt-auto w-fit rounded-full bg-accent-3/10 px-3 py-1 font-mono text-xs text-accent-3 ring-1 ring-accent-3/30">
                          {copy.leadershipStat}
                        </p>
                      )}
                    </article>
                  </TiltCard>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>

      <Marquee
        className="mt-16 md:mt-20"
        speed={45}
        items={orgNames.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className={`${styles.outline} flex items-center gap-4 font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold uppercase leading-none tracking-tight`}
          >
            {name}
            <span aria-hidden="true" className="text-accent/50 [-webkit-text-stroke:0]">
              ✦
            </span>
          </span>
        ))}
      />
    </section>
  );
}
