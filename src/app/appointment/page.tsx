import type { Metadata } from "next";
import { AppointmentWizard } from "@/components/AppointmentWizard";
import { FloorPlanGuide } from "@/components/FloorPlanGuide";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/ModernButtons";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Book Consultation",
  description:
    "Schedule a customized Vastu Vidya consultation with Architect Rahul Khode for residential, commercial, industrial, or land selection projects.",
};

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Customized Vastu Consultation"
        title="Book Your Appointment"
        subtitle={`Every space is unique. Select your project typology and preferred schedule below to connect directly with ${SITE_CONFIG.founder.name} for an on-site or online floor-plan review.`}
        breadcrumbName="Book Appointment"
      >
        <WhatsAppButton
          label={`WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`}
        />
      </PageHero>

      <section className="bg-ivory py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FloorPlanGuide />
          <AppointmentWizard />
        </div>
      </section>
    </>
  );
}
