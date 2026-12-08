export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Land & Master Planning";

export interface VastuProject {
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory;
  year: string;
  area: string;
  status: string;
  scope: string;
  coverImage: string;
  gallery: string[];
  synopsis: string;
  vastuApproach: string;
}

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
  "Land & Master Planning",
];

/**
 * Intentionally left empty for now — Architect Rahul Khode will populate
 * completed Vastu architectural projects here later.
 */
export const PROJECTS: VastuProject[] = [];

export function getProjectBySlug(slug: string): VastuProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
