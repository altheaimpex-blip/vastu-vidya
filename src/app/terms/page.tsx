import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing architectural Vastu consultations and informational content on Vastu Vidya.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Consultation Guidelines"
        title="Terms of Service"
        subtitle={`Terms governing architectural Vastu consultations and educational resources on ${SITE_CONFIG.brandName}.`}
        breadcrumbName="Terms of Service"
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-parchment p-8 sm:p-10 space-y-6 text-[15px] leading-[1.8] text-graphite shadow-sm">
            <p>
              Welcome to {SITE_CONFIG.brandName}. By accessing this website or
              requesting a Vastu consultation with {SITE_CONFIG.founder.name},
              you agree to the following terms.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-obsidian pt-2">
              1. Customized Consultation Scope
            </h2>
            <p>
              Every residential, commercial, industrial, or land-selection
              project carries unique site dimensions, structural constraints,
              and goals. Consultancy deliverables, timelines, and professional
              engagement terms are customized to each assignment after reviewing
              your project requirements.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-obsidian pt-2">
              2. Educational &amp; Advisory Content
            </h2>
            <p>
              Articles published in our Insights &amp; Blog section explain
              classical Vastu Shastra concepts for educational awareness. Formal
              architectural or remedial recommendations should only be executed
              following a project-specific review.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-obsidian pt-2">
              3. Intellectual Property
            </h2>
            <p>
              All original text, architectural diagrams, and Vastu Vidya brand
              assets on this website remain the intellectual property of{" "}
              {SITE_CONFIG.brandName}.
            </p>
            <div className="pt-6 border-t border-parchment">
              <Link
                href="/appointment"
                className="text-sm font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4"
              >
                Request a Customized Consultation →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
