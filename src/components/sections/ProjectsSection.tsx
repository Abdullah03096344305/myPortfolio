import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsShowcase } from "./projects/ProjectsShowcase";
import type { ProjectView } from "./projects/types";

/** True when `src` (a public URL path such as `/projects/x/cover.webp`) exists on disk at build time. */
function publicFileExists(src?: string): src is string {
  return Boolean(src) && existsSync(path.join(process.cwd(), "public", src as string));
}

/** Featured product rows, a grid of other projects and a deep-linkable case-study modal. */
export function ProjectsSection() {
  const projects: ProjectView[] = profile.projects.map((p) => ({
    ...p,
    hasCover: publicFileExists(p.cover),
    galleryImages: (p.gallery ?? []).filter(publicFileExists),
  }));

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section">
      <SectionHeading id="projects" index={site.projects.index} eyebrow={site.projects.eyebrow} title={site.projects.title} />
      <ProjectsShowcase projects={projects} />
    </section>
  );
}
