import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { GradientBorderCard } from "@/components/ui/GradientBorderCard";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitText } from "@/components/ui/SplitText";
import { Tag } from "@/components/ui/Tag";
import { TiltCard } from "@/components/ui/TiltCard";

// Dev-only showcase of UI primitives (copy here is test content, not site copy).
export default function UIShowcase() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main id="main" className="section space-y-20">
      <SectionHeading id="showcase" index="00" eyebrow="Design system" title="UI primitives showcase" subtitle="Every component in src/components/ui." />
      <div className="flex flex-wrap gap-4">
        <Button icon={<ArrowRight className="size-4" />}>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <MagneticWrap>
          <Button href="#">Magnetic link</Button>
        </MagneticWrap>
      </div>
      <div className="flex flex-wrap gap-2">
        {["React", "Next.js", "TypeScript"].map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <TiltCard className="p-8" data-cursor="view">
          <h3 className="font-display text-2xl">TiltCard</h3>
          <p className="text-muted">Spotlight + glare follow the pointer.</p>
        </TiltCard>
        <GradientBorderCard>
          <h3 className="font-display text-2xl">GradientBorderCard</h3>
          <p className="text-muted">Rotating conic border.</p>
        </GradientBorderCard>
      </div>
      <Reveal>
        <p className="font-display text-5xl">
          <Counter value={5000} suffix="+" />
        </p>
      </Reveal>
      <SplitText as="p" by="chars" text="SplitText chars" className="font-display text-4xl" />
      <Marquee items={["MLSA", "GDG Lahore", "ACM", "SOFTEC"].map((t) => <Tag key={t}>{t}</Tag>)} speed={20} />
    </main>
  );
}
