import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  FIVE_ELEMENTS,
  SERVICES,
  type ServiceItem,
} from "@/data/vastu-content";
import { SITE_CONFIG } from "@/data/site";
import { PageHero } from "./PageHero";
import { InkButton, SectionEyebrow, WhatsAppButton } from "./ModernButtons";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <article className="bg-ivory">
      <PageHero
        eyebrow={`Service ${service.code} · Customized Engagement`}
        title={service.title}
        subtitle={service.heroSubheadline}
        breadcrumbName={service.navTitle}
      >
        <WhatsAppButton
          label="Consult on WhatsApp"
          message={`Hello ${SITE_CONFIG.founder.name}, I would like to book a consultation for ${service.title}.`}
        />
        <InkButton href="/appointment" variant="ghost-dark">
          Book Appointment
        </InkButton>
      </PageHero>

      {/* Main Content Split */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Narrative Left */}
            <div className="lg:col-span-7 space-y-10">
              <div className="rounded-3xl bg-white border border-parchment p-6 sm:p-8 shadow-sm">
                <div className="relative aspect-[16/9] rounded-2xl bg-ivory border border-parchment overflow-hidden mb-6">
                  <Image
                    src={service.imagePath}
                    alt={`${service.title} — Vastu Vidya illustration`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain p-6"
                  />
                </div>
                <p className="text-graphite text-base leading-relaxed">
                  {service.cardSummary}
                </p>
              </div>

              <div className="space-y-4">
                <SectionEyebrow>Overview</SectionEyebrow>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
                  {service.introHeading}
                </h2>
                {service.introParagraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base leading-[1.8] text-graphite"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="space-y-4">
                <SectionEyebrow>Methodology</SectionEyebrow>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
                  {service.approachHeading}
                </h2>
                {service.approachParagraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base leading-[1.8] text-graphite"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Deliverables Right */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
              <div className="rounded-3xl bg-white border border-parchment p-6 sm:p-8 shadow-sm space-y-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark pb-3 border-b border-parchment">
                  {service.listHeading}
                </div>
                <ul className="space-y-4">
                  {service.listItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-[#128C7E] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="text-graphite leading-relaxed">
                        {item.label && (
                          <strong className="text-obsidian font-semibold">
                            {item.label}:{" "}
                          </strong>
                        )}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <WhatsAppButton
                    label="Enquire on WhatsApp"
                    message={`Hello ${SITE_CONFIG.founder.name}, I would like to discuss ${service.title}.`}
                    className="w-full"
                  />
                </div>
              </div>

              {service.secondaryListItems && (
                <div className="rounded-3xl bg-vellum/70 border border-parchment p-6 sm:p-8 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    {service.secondaryListHeading}
                  </p>
                  {service.secondaryListSubheading && (
                    <h3 className="font-serif text-xl font-semibold text-obsidian">
                      {service.secondaryListSubheading}
                    </h3>
                  )}
                  <ul className="space-y-2.5 text-sm text-graphite">
                    {service.secondaryListItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-gold-dark font-bold">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Optional 5 Great Elements Strip */}
      {service.showFiveElements && (
        <section className="bg-vellum/55 py-16 border-b border-parchment">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 space-y-2">
              <SectionEyebrow>Foundation</SectionEyebrow>
              <h2 className="font-serif text-3xl font-semibold text-obsidian">
                The Five Elements in Space
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {FIVE_ELEMENTS.map((el) => (
                <div
                  key={el.name}
                  className="rounded-2xl bg-white border border-parchment p-5 space-y-3 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-xl bg-ivory border border-parchment flex items-center justify-center p-2">
                    <Image
                      src={el.iconPath}
                      alt={`${el.name} (${el.sanskrit}) element icon`}
                      width={36}
                      height={36}
                      className="w-9 h-9 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-obsidian">
                      {el.name}
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {el.sanskrit}
                    </p>
                    <p className="mt-2 text-xs text-graphite leading-relaxed">
                      {el.serviceDesc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="pb-6 mb-8 border-b border-parchment flex items-center justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
              Explore Related Services
            </h2>
            <Link
              href="/#services"
              className="text-xs font-semibold uppercase tracking-wider text-gold-dark hover:underline"
            >
              All 6 Services
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="group rounded-3xl bg-ivory border border-parchment hover:border-gold/60 hover:shadow-md p-6 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block rounded-full bg-white border border-parchment px-3 py-1 text-[11px] font-semibold text-gold-dark">
                    Service {item.code}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-obsidian group-hover:text-gold-dark transition-colors">
                    {item.navTitle}
                  </h3>
                  <p className="mt-2 text-xs text-graphite leading-relaxed">
                    {item.heroSubheadline}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-obsidian group-hover:text-gold-dark">
                  <span>View Service</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
