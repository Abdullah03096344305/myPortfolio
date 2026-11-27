import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { GradientBorderCard } from "@/components/ui/GradientBorderCard";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./contact/ContactForm";
import { ContactMethods } from "./contact/ContactMethods";

/** Contact methods + validated form (Server Action → Resend, `mailto:` fallback) + "Say hello" CTA. */
export function ContactSection() {
  const copy = site.contact;
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section">
      <SectionHeading
        id="contact"
        index={copy.index}
        eyebrow={copy.eyebrow}
        title={copy.title}
        className="contact-heading"
      />

      <Reveal className="-mt-8 mb-14 flex flex-wrap items-center gap-x-4 gap-y-2 md:-mt-12 md:mb-20">
        <span className="inline-flex items-center gap-2.5 rounded-full hairline bg-surface/50 px-3.5 py-1.5 font-mono text-xs text-muted">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {profile.availability}
        </span>
        <p className="max-w-xl text-muted">{copy.intro}</p>
      </Reveal>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <ContactMethods />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.08}>
          <GradientBorderCard innerClassName="p-6 md:p-9">
            <ContactForm />
          </GradientBorderCard>
        </Reveal>
      </div>

      <div className="mt-20 flex justify-center md:mt-28">
        <MagneticWrap strength={0.4}>
          <a
            href={`mailto:${profile.email}`}
            data-cursor="link"
            className="group relative grid size-40 place-items-center overflow-hidden rounded-full bg-gradient-signature font-display text-xl font-semibold text-white shadow-[0_20px_80px_-20px_rgba(124,92,255,0.9)] transition-[transform,box-shadow] duration-500 ease-(--ease-out-expo) hover:scale-105 hover:glow md:size-48 md:text-2xl"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-0 rounded-full bg-white/15 transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-100"
            />
            <span className="relative">{copy.sayHello}</span>
          </a>
        </MagneticWrap>
      </div>
    </section>
  );
}
