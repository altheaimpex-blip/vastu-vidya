import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/data/vastu-content";

const slug = "vastu-corrections-remedial-solutions";
const service = getServiceBySlug(slug);

export const metadata: Metadata = {
  title: service?.title ?? "Vastu Corrections & Remedial Solutions",
  description: service?.cardSummary,
};

export default function VastuCorrectionsPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
