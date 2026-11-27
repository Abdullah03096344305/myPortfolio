export type SocialKey = "github" | "linkedin" | "email" | "phone" | "website";
export interface Social { key: SocialKey; label: string; href: string }
export interface Stat { value: number; suffix?: string; label: string }

export interface Experience {
  company: string; role: string; type: "Full-time" | "Internship";
  start: string; end: string | "Present"; location: string;
  summary: string; highlights: string[]; tech: string[];
  logo?: string; url?: string;
}

export interface Project {
  slug: string; name: string; tagline: string;
  period?: string; status: "Live" | "In Progress" | "Academic";
  description: string; highlights: string[]; tech: string[];
  architecture?: string[];            // short bullets for the case-study modal
  metrics?: { label: string; value: string }[];
  cover?: string; gallery?: string[];
  links: { live?: string; github?: string; caseStudy?: string };
  featured: boolean; accent: string;  // hex used for card glow
}

export interface SkillGroup { name: "Frontend" | "Backend" | "AI / ML" | "DevOps & Cloud" | "Databases" | "Tools"; skills: { name: string; icon?: string }[] }
export interface Education { degree: string; school: string; start: string; end: string; location: string; notes?: string[] }
export interface Certification { name: string; issuer: string; year?: string; url?: string }
export interface Leadership { org: string; role: string; description: string }

export interface Profile {
  name: string; fullName: string; title: string; roles: string[]; // roles rotate in hero
  tagline: string; summary: string; about: string[]; location: string;
  email: string; phone: string; availability: string;
  photo: string; resumeUrl: string; siteUrl: string;
  socials: Social[]; stats: Stat[];
  experience: Experience[]; projects: Project[]; skills: SkillGroup[];
  education: Education[]; certifications: Certification[]; leadership: Leadership[];
}
