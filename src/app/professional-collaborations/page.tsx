import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/data/vastu-content";

const slug = "professional-collaborations";
const service = getServiceBySlug(slug);

export const metadata: Metadata = {
  title: service?.title ?? "Professional Collaborations",
  description: service?.cardSummary,
};

export default function ProfessionalCollaborationsPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
