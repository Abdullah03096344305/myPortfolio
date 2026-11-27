import {
  Brain,
  Code2,
  Database,
  Network,
  Server,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { DiMsqlServer } from "react-icons/di";
import { FaAws } from "react-icons/fa6";
import {
  SiAnsible,
  SiClaude,
  SiDeepseek,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiFigma,
  SiFlask,
  SiGit,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPostgresql,
  SiPuppeteer,
  SiPython,
  SiReact,
  SiRedux,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import type { SkillGroup } from "@/data/types";

export type CategoryName = SkillGroup["name"];

type IconComp = ComponentType<SVGProps<SVGSVGElement>> | LucideIcon;

/** Category colours (task 09). */
export const CATEGORY_COLORS: Record<CategoryName, string> = {
  Frontend: "#22D3EE",
  Backend: "#7C5CFF",
  "AI / ML": "#F472B6",
  "DevOps & Cloud": "#F59E0B",
  Databases: "#34D399",
  Tools: "#A1A1AA",
};

export const CATEGORY_ICONS: Record<CategoryName, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  "AI / ML": Brain,
  "DevOps & Cloud": Workflow,
  Databases: Database,
  Tools: Wrench,
};

/** Brand icon + brand colour per skill name; unknown names fall back to a generic icon. */
const SKILL_ICONS: Record<string, { icon: IconComp; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  Redux: { icon: SiRedux, color: "#764ABC" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  Tailwind: { icon: SiTailwindcss, color: "#06B6D4" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Express: { icon: SiExpress, color: "#FFFFFF" },
  "ASP.NET Core": { icon: SiDotnet, color: "#512BD4" },
  Supabase: { icon: SiSupabase, color: "#3FCF8E" },
  "REST APIs": { icon: Network, color: "#7C5CFF" },
  Python: { icon: SiPython, color: "#3776AB" },
  TensorFlow: { icon: SiTensorflow, color: "#FF6F00" },
  OpenCV: { icon: SiOpencv, color: "#5C3EE8" },
  Flask: { icon: SiFlask, color: "#FFFFFF" },
  "Claude API": { icon: SiClaude, color: "#D97757" },
  DeepSeek: { icon: SiDeepseek, color: "#4D6BFE" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Kubernetes: { icon: SiKubernetes, color: "#326CE5" },
  AWS: { icon: FaAws, color: "#FF9900" },
  Azure: { icon: VscAzure, color: "#0078D4" },
  Jenkins: { icon: SiJenkins, color: "#D24939" },
  Ansible: { icon: SiAnsible, color: "#EE0000" },
  "CI/CD": { icon: Workflow, color: "#F59E0B" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  "MS SQL": { icon: DiMsqlServer, color: "#CC2927" },
  Git: { icon: SiGit, color: "#F05032" },
  Stripe: { icon: SiStripe, color: "#635BFF" },
  Puppeteer: { icon: SiPuppeteer, color: "#40B5A4" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
};

export function skillIcon(name: string): { icon: IconComp; color: string } {
  return SKILL_ICONS[name] ?? { icon: Code2, color: "#EDEDF2" };
}

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const Icon = skillIcon(name).icon;
  return <Icon className={className} aria-hidden="true" />;
}

export interface SphereItem {
  name: string;
  category: CategoryName;
  color: string;
}

export function flattenSkills(groups: SkillGroup[]): SphereItem[] {
  return groups.flatMap((g) =>
    g.skills.map((s) => ({ name: s.name, category: g.name, color: CATEGORY_COLORS[g.name] })),
  );
}
