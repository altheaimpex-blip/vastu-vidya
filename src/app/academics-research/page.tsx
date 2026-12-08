import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/data/vastu-content";

const slug = "academics-research";
const service = getServiceBySlug(slug);

export const metadata: Metadata = {
  title: service?.title ?? "Academics & Research",
  description: service?.cardSummary,
};

export default function AcademicsResearchPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
