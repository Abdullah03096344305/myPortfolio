import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/types";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";

/** Outbound project links — renders only the ones that exist. */
export function ProjectLinks({ links, name }: { links: Project["links"]; name: string }) {
  const items: { href: string; label: string; icon: ReactNode }[] = [];
  if (links.live) items.push({ href: links.live, label: site.projects.live, icon: <ArrowUpRight className="size-4" /> });
  if (links.github) items.push({ href: links.github, label: site.projects.github, icon: <FaGithub className="size-4" /> });
  if (links.caseStudy) items.push({ href: links.caseStudy, label: site.projects.caseStudy, icon: <ArrowUpRight className="size-4" /> });

  return items.map((l) => (
    <Button
      key={l.href}
      href={l.href}
      target="_blank"
      rel="noopener noreferrer"
      variant="outline"
      size="sm"
      icon={l.icon}
      aria-label={`${name} — ${l.label}`}
    >
      {l.label}
    </Button>
  ));
}

/** Whether a project has any outbound link. */
export const hasLinks = (links: Project["links"]) => Boolean(links.live || links.github || links.caseStudy);
