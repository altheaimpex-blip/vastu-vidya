import Link from "next/link";
import { Compass, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { InkButton, WhatsAppButton } from "./ModernButtons";
import { SERVICE_NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-obsidian-grid text-ivory border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top CTA Strip (Beyond Alphabets signature) */}
        <div className="rounded-3xl bg-white/[0.04] border border-gold/25 p-6 sm:p-8 lg:p-10 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-2">
              <Compass className="w-4 h-4" />
              <span>Direct Consultation — Nagpur, India &amp; Global</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory">
              Ready to align your space with classical Vastu Vidya?
            </h2>
            <p className="text-ivory/75 text-sm sm:text-base mt-2">
              Connect directly with{" "}
              <strong className="text-ivory">{SITE_CONFIG.founder.name}</strong>{" "}
              via WhatsApp or schedule a customized residential, commercial,
              industrial, or land evaluation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <WhatsAppButton
              label="WhatsApp Consultation"
              message={`Hello ${SITE_CONFIG.founder.name}, I would like to book a customized Vastu Vidya consultation.`}
            />
            <InkButton href="/appointment" variant="ghost-dark">
              Book Appointment
            </InkButton>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandMark inverted />
            <p className="text-sm text-ivory/70 leading-relaxed">
              Founded by{" "}
              <span className="text-ivory font-medium">
                {SITE_CONFIG.founder.name}
              </span>{" "}
              (Est. {SITE_CONFIG.founder.graduatedYear}), integrating Stapatya
              Veda and classical Vastu Shastra with contemporary architectural
              planning and non-invasive spatial remedies.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-xs text-gold-light">
              <Compass className="w-3.5 h-3.5" />
              <span>22+ Years Architectural Practice</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/" className="hover:text-gold-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-gold-light transition-colors"
                >
                  About {SITE_CONFIG.founder.shortName}
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-gold-light transition-colors"
                >
                  Projects Archive
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-gold-light transition-colors"
                >
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/appointment"
                  className="hover:text-gold-light transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold-light transition-colors"
                >
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Offered */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-4">
              Services Offered
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {SERVICE_NAV_LINKS.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.href}
                    className="hover:text-gold-light transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-ivory/50">
                    Phone &amp; WhatsApp
                  </div>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="hover:text-white transition-colors block font-medium text-ivory"
                  >
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div className="break-all">
                  <div className="text-xs text-ivory/50">Official Email</div>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-white transition-colors block text-ivory"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName} —{" "}
            {SITE_CONFIG.founder.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-gold-light transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-gold-light transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
