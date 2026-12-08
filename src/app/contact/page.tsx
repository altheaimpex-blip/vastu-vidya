import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { InkButton, WhatsAppButton } from "@/components/ModernButtons";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Vastu Vidya and Architect Rahul Khode at 1st Floor, 96, Abhyankar Nagar, Nagpur-440010, +91-96650 41000, or earthfoundation.ctfa@gmail.com.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Direct Consultation Desk"
        title="Connect With Vastu Vidya"
        subtitle="Book a confidential on-site visit in Nagpur or an online floor-plan & video consultation directly on WhatsApp or Email."
        breadcrumbName="Contact"
      >
        <WhatsAppButton
          label={`WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`}
        />
        <InkButton href="/appointment" variant="ghost-dark">
          Open Appointment Wizard
        </InkButton>
      </PageHero>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Sidebar (Beyond Alphabets Obsidian Card + Map) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-obsidian text-ivory p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Direct Channels
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                  {SITE_CONFIG.founder.name}
                </h2>
                <p className="text-xs text-ivory/70 mt-0.5">
                  {SITE_CONFIG.founder.title}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      WhatsApp &amp; Phone
                    </div>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="block text-base font-semibold text-ivory hover:text-gold-light mt-0.5"
                    >
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </a>
                    <p className="text-xs text-ivory/65 mt-1">
                      Direct channel for site reviews, floor plans, and
                      customized consultation scheduling.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div className="break-all">
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      Official Email
                    </div>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="block text-sm font-medium text-ivory hover:text-gold-light mt-0.5"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      Nagpur Studio
                    </div>
                    <div className="text-sm font-medium text-ivory mt-0.5">
                      {SITE_CONFIG.contact.address}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      Consultation Scope
                    </div>
                    <p className="text-xs text-ivory/75 mt-1 leading-relaxed">
                      All residential, commercial, industrial, and land-selection
                      engagements are customized to your project requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-parchment bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-gold-dark pb-3 border-b border-parchment">
                <span>Abhyankar Nagar · Nagpur</span>
                <span className="font-mono text-muted">21.12° N, 79.06° E</span>
              </div>
              <div className="rounded-2xl bg-archival-grid bg-ivory border border-parchment p-5 space-y-3">
                <p className="font-serif text-xl font-semibold text-obsidian">
                  Vastu Vidya Architectural Studio
                </p>
                <p className="text-sm text-graphite leading-relaxed">
                  {SITE_CONFIG.contact.address}
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1st+Floor+96+Abhyankar+Nagar+Nagpur+440010"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-obsidian hover:bg-[#1E2636] text-ivory px-5 py-2.5 text-xs font-semibold transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-gold-light" />
                  <span>Open Studio in Google Maps →</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
