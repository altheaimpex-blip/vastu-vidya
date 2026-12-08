import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { MandalaLogo } from "./MandalaLogo";
import { SERVICE_NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white border-t border-white/10 pb-24 md:pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              aria-label="Vastu Vidya — Home"
              className="inline-block"
            >
              <MandalaLogo variant="light" showSubtitle />
            </Link>
            <p className="text-[14px] leading-relaxed text-white/75 max-w-sm">
              Founded by {SITE_CONFIG.founder.name} (Est.{" "}
              {SITE_CONFIG.founder.graduatedYear}), delivering research-grounded
              architectural Vastu consulting, land evaluation, and non-invasive
              spatial harmony.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-[12px] text-white/90">
              <ShieldCheck className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>Scientific · Non-Fear-Based · Architectural</span>
            </div>
            <div className="pt-1">
              <Link
                href="/appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-gold hover:bg-gold/90 text-navy font-semibold transition-colors px-5 py-2.5 text-[13px]"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Founder
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-white transition-colors"
                >
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/appointment"
                  className="hover:text-white transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Offered */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">
              Consultancy Services
            </h2>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              {SERVICE_NAV_LINKS.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">
              Studio &amp; Direct Desk
            </h2>
            <div className="space-y-4 text-[14px] text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-gold shrink-0 mt-1"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">{SITE_CONFIG.contact.address}</p>
              </div>
              <div>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-gold transition-colors font-semibold"
                >
                  <MessageCircle
                    className="w-4 h-4 text-gold shrink-0"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
                </a>
                <p className="text-[12px] text-white/60 mt-1 pl-6">
                  On-Site &amp; Online Floor-Plan Consultations
                </p>
              </div>
              <p className="text-[12px] text-white/65 bg-white/5 border border-white/10 rounded-lg p-3 leading-relaxed">
                Consultations are customized to property scale, site orientation,
                and architectural scope.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-white/60">
          <p>
            Copyright &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}.
            All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
