import type { Metadata } from "next";
import Image from "next/image";
import { Award, Building2, Compass } from "lucide-react";
import { PracticeAccordion } from "@/components/PracticeAccordion";
import { PageHero } from "@/components/PageHero";
import {
  InkButton,
  SectionEyebrow,
  WhatsAppButton,
} from "@/components/ModernButtons";
import { SITE_CONFIG } from "@/data/site";
import { ABOUT_CONTENT } from "@/data/vastu-content";

export const metadata: Metadata = {
  title: "About Architect Rahul Khode",
  description:
    "Meet Architect Rahul Khode, founder of Vastu Vidya (Est. 2004). Over 22 years blending modern architecture with classical Vastu Shastra.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`Innovator & Practice · Since ${SITE_CONFIG.founder.graduatedYear}`}
        title={SITE_CONFIG.founder.name}
        subtitle={`${SITE_CONFIG.founder.title} — ${SITE_CONFIG.founder.experienceYears} years integrating modern architectural engineering with the classical science of Stapatya Veda.`}
        breadcrumbName="About"
      >
        <WhatsAppButton
          label="Consult Ar. Rahul Khode"
          message={`Hello ${SITE_CONFIG.founder.name}, after reading your profile on Vastu Vidya, I would like to book a consultation.`}
        />
        <InkButton href="/appointment" variant="ghost-dark">
          Schedule Appointment
        </InkButton>
      </PageHero>

      {/* Biography + Portrait */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-white border border-parchment p-6 text-center shadow-sm">
              <div className="w-48 h-48 mx-auto rounded-full border-4 border-gold/45 bg-ivory overflow-hidden shadow-md">
                <Image
                  src={SITE_CONFIG.founder.photoPath}
                  alt={`${SITE_CONFIG.founder.name} — Innovator of Vastu Vidya`}
                  width={260}
                  height={260}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-obsidian mt-5">
                {SITE_CONFIG.founder.name}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mt-1">
                {SITE_CONFIG.contact.city}, India • Est.{" "}
                {SITE_CONFIG.founder.graduatedYear}
              </p>
              <div className="mt-5 pt-5 border-t border-parchment text-left space-y-2.5 text-xs text-graphite">
                <div className="flex items-start gap-2">
                  <Award className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>B.Arch Graduate ({SITE_CONFIG.founder.graduatedYear})</span>
                </div>
                <div className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>22+ Years Architectural Vastu Practice</span>
                </div>
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>Residential, Commercial, Industrial &amp; Sacred</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-obsidian text-ivory p-6 space-y-3">
              <div className="text-xs uppercase tracking-[0.18em] text-gold-light font-semibold">
                Architect&apos;s Verse
              </div>
              <p className="font-serif italic text-lg leading-relaxed text-ivory/95">
                {ABOUT_CONTENT.openingPoem.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-7">
            <SectionEyebrow>Journey &amp; Philosophy</SectionEyebrow>
            <blockquote className="rounded-2xl bg-white border-l-4 border-gold p-6 font-serif italic text-2xl sm:text-[26px] leading-[1.45] text-obsidian shadow-sm">
              {ABOUT_CONTENT.leadQuote}
            </blockquote>

            <div className="space-y-5 text-base leading-[1.85] text-graphite">
              {ABOUT_CONTENT.narrativePoem.map((stanza, idx) => (
                <p key={idx}>{stanza}</p>
              ))}
            </div>

            <blockquote className="rounded-3xl bg-obsidian text-ivory p-6 sm:p-8 font-serif italic text-xl leading-[1.55]">
              {ABOUT_CONTENT.synthesisQuote}
            </blockquote>

            <p className="text-base font-semibold text-obsidian pt-1">
              {ABOUT_CONTENT.signatureLine}
            </p>
          </div>
        </div>
      </section>

      {/* Practice Chronology Accordion */}
      <section className="bg-vellum/55 py-16 sm:py-20 border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <SectionEyebrow>Practice Chronology</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                22 Years of Architectural Evolution
              </h2>
            </div>
            <span className="rounded-full bg-white border border-parchment px-4 py-1.5 text-xs font-semibold text-gold-dark">
              2004 — 2026
            </span>
          </header>

          <PracticeAccordion />
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-obsidian-grid text-ivory p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 border border-gold/25">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow light>Customized Spatial Guidance</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                Let&rsquo;s Create a Balanced Future Together
              </h2>
              <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                Every residential, commercial, industrial, or land project is
                evaluated individually by {SITE_CONFIG.founder.name}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <WhatsAppButton label="Consult on WhatsApp" />
              <InkButton href="/appointment" variant="ghost-dark">
                Book Appointment
              </InkButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
