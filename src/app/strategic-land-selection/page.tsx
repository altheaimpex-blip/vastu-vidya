import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/data/vastu-content";

const slug = "strategic-land-selection";
const service = getServiceBySlug(slug);

export const metadata: Metadata = {
  title: service?.title ?? "Strategic Land Selection",
  description: service?.cardSummary,
};

export default function StrategicLandSelectionPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
