import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Vastu Vidya architectural Vastu consultancy and consultation inquiry records.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Client Confidentiality"
        title="Privacy Policy"
        subtitle={`How ${SITE_CONFIG.brandName} protects architectural drawings, site plans, and consultation details.`}
        breadcrumbName="Privacy Policy"
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-parchment p-8 sm:p-10 space-y-6 text-[15px] leading-[1.8] text-graphite shadow-sm">
            <p>
              {SITE_CONFIG.brandName}, led by {SITE_CONFIG.founder.name},
              respects the confidentiality of every architectural drawing, site
              plan, and personal detail shared during consultation inquiries.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-obsidian pt-2">
              1. Information Collected
            </h2>
            <p>
              When you submit an inquiry or consultation request via our
              website, email ({SITE_CONFIG.contact.email}), or WhatsApp (
              {SITE_CONFIG.contact.whatsappDisplay}), we collect only the
              contact details, site location, and project scope notes you
              voluntarily provide.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-obsidian pt-2">
              2. How We Use Information
            </h2>
            <p>
              Information shared with {SITE_CONFIG.brandName} is used solely to
              evaluate your spatial requirements, schedule consultations, and
              prepare customized Vastu architectural recommendations. Floor
              plans and property documents are never sold, rented, or disclosed
              to third parties.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-obsidian pt-2">
              3. Contact &amp; Updates
            </h2>
            <p>
              For questions regarding your inquiry data, please contact our
              Nagpur studio at {SITE_CONFIG.contact.address} or via WhatsApp at{" "}
              {SITE_CONFIG.contact.whatsappDisplay}.
            </p>
            <div className="pt-6 border-t border-parchment">
              <Link
                href="/contact"
                className="text-sm font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4"
              >
                Return to Contact →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
