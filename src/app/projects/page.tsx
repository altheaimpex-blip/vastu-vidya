import type { Metadata } from "next";
import { ProjectsView } from "@/components/ProjectsView";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Curated Vastu architectural portfolio by Architect Rahul Khode across residential, commercial, industrial, and master-planning typologies.",
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
