import type { Project } from "@/data/types";

/** A project enriched at build time with which of its images actually exist in `public/`. */
export interface ProjectView extends Project {
  hasCover: boolean;
  galleryImages: string[];
}
