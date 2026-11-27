import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { Marquee } from "@/components/ui/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsCanvas } from "@/components/three/SkillsCanvas";
import { SkillList } from "./skills/SkillList";
import { flattenSkills, SkillIcon, skillIcon } from "./skills/skillMeta";

function LogoChip({ name }: { name: string }) {
  const { color } = skillIcon(name);
  return (
    <span
      className="group/logo hairline bg-surface/60 text-muted hover:text-text inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-sm transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/20"
      style={{ ["--brand" as string]: color }}
    >
      <SkillIcon
        name={name}
        className="size-4 transition-colors duration-300 group-hover/logo:text-(--brand)"
      />
      {name}
    </span>
  );
}

/** Toolkit: interactive 3D skill sphere linked to a categorised list, plus a double logo marquee. */
export function SkillsSection() {
  const { skills } = profile;
  const items = flattenSkills(skills);
  const half = Math.ceil(items.length / 2);
  const rowA = items.slice(0, half).map((i) => <LogoChip key={i.name} name={i.name} />);
  const rowB = items.slice(half).map((i) => <LogoChip key={i.name} name={i.name} />);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="section">
      <SectionHeading
        id="skills"
        index={site.skills.index}
        eyebrow={site.skills.eyebrow}
        title={site.skills.title}
      />

      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:max-w-none">
          <SkillsCanvas items={items} dragHint={site.skills.dragHint} />
        </div>
        <SkillList groups={skills} label={site.skills.listLabel} />
      </div>

      <div aria-hidden="true" className="mt-20 space-y-4 md:mt-28">
        <Marquee items={rowA} speed={40} />
        <Marquee items={rowB} speed={46} reverse />
      </div>
    </section>
  );
}
