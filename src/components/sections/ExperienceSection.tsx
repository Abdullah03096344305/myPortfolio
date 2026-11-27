import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "./experience/ExperienceTimeline";

/** Work history as a scroll-drawn vertical timeline. */
export function ExperienceSection() {
  const { index, eyebrow, title } = site.experience;
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section">
      <SectionHeading id="experience" index={index} eyebrow={eyebrow} title={title} />
      <ExperienceTimeline items={profile.experience} />
    </section>
  );
}
