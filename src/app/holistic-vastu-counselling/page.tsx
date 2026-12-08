import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/data/vastu-content";

const slug = "holistic-vastu-counselling";
const service = getServiceBySlug(slug);

export const metadata: Metadata = {
  title: service?.title ?? "Holistic Vastu Counselling",
  description: service?.cardSummary,
};

export default function HolisticVastuCounsellingPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
