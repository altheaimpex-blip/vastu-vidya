"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Compass } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { WhatsAppButton } from "./ModernButtons";
import { SERVICE_NAV_LINKS, SITE_CONFIG } from "@/data/site";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Appointment", href: "/appointment" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [servicesMenuPath, setServicesMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileMenuPath === pathname;
  const servicesOpen = servicesMenuPath === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuPath((prevPath) => {
      const prev = prevPath === pathname;
      const val = typeof next === "function" ? next(prev) : next;
      return val ? pathname : null;
    });
  };

  const setServicesOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setServicesMenuPath((prevPath) => {
      const prev = prevPath === pathname;
      const val = typeof next === "function" ? next(prev) : next;
      return val ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuPath(null);
        setServicesMenuPath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesMenuPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  const isServiceActive = SERVICE_NAV_LINKS.some((s) => pathname === s.href);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle Top Prestige Bar (Beyond Alphabets signature) */}
      <div className="bg-obsidian text-ivory/85 text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 truncate">
            <Compass
              className="w-3.5 h-3.5 text-gold-light shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">
              <strong className="text-gold-light font-semibold">
                Stapatya Veda &amp; Architectural Vastu
              </strong>{" "}
              <span className="hidden sm:inline text-ivory/70">
                • 22+ Years Practice Since 2004 • {SITE_CONFIG.contact.address}
              </span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-ivory/75">
            <span>{SITE_CONFIG.contact.email}</span>
            <Link
              href="/appointment"
              className="text-gold-light hover:text-white underline underline-offset-4 transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-ivory/92 backdrop-blur-lg border-parchment shadow-[0_10px_30px_-15px_rgba(19,24,34,0.14)]"
            : "bg-ivory/95 backdrop-blur-md border-parchment/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-3">
          <Link href="/" aria-label="Vastu Vidya Home" className="shrink-0">
            <BrandMark />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5 2xl:gap-1"
          >
            {PRIMARY_LINKS.slice(0, 2).map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap px-2.5 2xl:px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors ${
                    active
                      ? "text-obsidian bg-vellum font-semibold"
                      : "text-graphite hover:text-obsidian hover:bg-vellum/60"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-gold" />
                  )}
                </Link>
              );
            })}

            {/* Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap px-2.5 2xl:px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors cursor-pointer ${
                  isServiceActive
                    ? "text-obsidian bg-vellum font-semibold"
                    : "text-graphite hover:text-obsidian hover:bg-vellum/60"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-white border border-parchment shadow-xl p-2 z-50">
                  <div className="px-3.5 py-2 border-b border-parchment mb-1 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      6 Practice Services
                    </span>
                    <Link
                      href="/#services"
                      onClick={() => setServicesOpen(false)}
                      className="text-xs font-semibold text-obsidian hover:text-gold-dark underline"
                    >
                      Overview
                    </Link>
                  </div>
                  {SERVICE_NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                        isActive(item.href)
                          ? "bg-vellum text-obsidian"
                          : "hover:bg-ivory text-ink"
                      }`}
                    >
                      <div className="text-sm font-semibold">
                        <span className="text-gold-dark mr-1.5 font-mono text-xs">
                          {item.code}
                        </span>
                        {item.title}
                      </div>
                      <div className="text-xs text-muted mt-0.5">
                        {item.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {PRIMARY_LINKS.slice(2).map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap px-2.5 2xl:px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors ${
                    active
                      ? "text-obsidian bg-vellum font-semibold"
                      : "text-graphite hover:text-obsidian hover:bg-vellum/60"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:block whitespace-nowrap">
              <WhatsAppButton
                variant="compact"
                label="WhatsApp Consult"
                showPulse={false}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-parchment bg-white text-obsidian hover:bg-vellum transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[109px] bottom-0 z-50 bg-ivory border-t border-parchment overflow-y-auto px-5 py-6 space-y-4">
          <div className="flex flex-col space-y-1">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-vellum text-obsidian font-semibold"
                    : "text-ink hover:bg-vellum/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-parchment">
            <div className="text-xs font-semibold uppercase tracking-wider text-gold-dark px-2 mb-2">
              Architectural Vastu Services
            </div>
            <div className="flex flex-col space-y-1">
              {SERVICE_NAV_LINKS.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                    isActive(s.href)
                      ? "bg-vellum text-obsidian font-semibold"
                      : "text-graphite hover:bg-vellum/60"
                  }`}
                >
                  <span className="font-mono text-xs text-gold-dark mr-2">
                    {s.code}
                  </span>
                  {s.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-parchment">
            <WhatsAppButton
              label={`WhatsApp ${SITE_CONFIG.contact.whatsappDisplay}`}
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
