import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/data/vastu-content";

const slug = "architectural-planning-master-designing";
const service = getServiceBySlug(slug);

export const metadata: Metadata = {
  title: service?.title ?? "Architectural Planning & Master Designing",
  description: service?.cardSummary,
};

export default function ArchitecturalPlanningPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
