"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
  MapPin,
  Award,
} from "lucide-react";
import { MandalaLogo } from "./MandalaLogo";
import { MAIN_NAV_LINKS, SERVICE_NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [servicesMenuPath, setServicesMenuPath] = useState<string | null>(null);
  const [desktopMenuPath, setDesktopMenuPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileMenuPath === pathname;
  const servicesOpen = servicesMenuPath === pathname;
  const desktopDropdownOpen = desktopMenuPath === pathname;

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

  const setDesktopDropdownOpen = (
    next: boolean | ((prev: boolean) => boolean)
  ) => {
    setDesktopMenuPath((prevPath) => {
      const prev = prevPath === pathname;
      const val = typeof next === "function" ? next(prev) : next;
      return val ? pathname : null;
    });
  };

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDesktopMenuPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isServiceRoute = SERVICE_NAV_LINKS.some((s) => pathname === s.href);

  return (
    <>
      <header className="sticky top-0 z-50 bg-canvas/95 backdrop-blur-md border-b border-hairline shadow-xs">
        {/* Corporate Navy Utility Bar (VastuPlus-inspired) */}
        <div className="bg-navy text-white text-[12px]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-5 min-w-0">
              <p className="flex items-center gap-1.5 text-white/85 truncate">
                <MapPin
                  className="w-3.5 h-3.5 text-gold shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{SITE_CONFIG.contact.address}</span>
              </p>
              <span className="hidden md:inline-flex items-center gap-1.5 text-white/75 shrink-0">
                <Award className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>22+ Years Practice · Since 2004</span>
              </span>
            </div>
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-gold-soft transition-colors shrink-0 font-medium"
            >
              <MessageCircle
                className="w-3.5 h-3.5 text-gold"
                aria-hidden="true"
              />
              <span>Ask on WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        {/* Main Corporate Single-Row Navigation */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Vastu Vidya — Home"
            className="py-1.5 shrink-0"
          >
            <MandalaLogo variant="dark" showSubtitle />
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {MAIN_NAV_LINKS.map((item) => {
              if ("hasDropdown" in item && item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDesktopDropdownOpen(true)}
                    onMouseLeave={() => setDesktopDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={desktopDropdownOpen}
                      onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 text-[14px] font-semibold py-2 transition-colors border-b-2 ${
                        isServiceRoute
                          ? "text-royal border-gold"
                          : "text-primary border-transparent hover:text-royal"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          desktopDropdownOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {desktopDropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[360px]">
                        <div className="bg-canvas rounded-xl border border-hairline shadow-xl py-2 overflow-hidden">
                          <div className="px-4 py-2.5 bg-slate-surface border-b border-hairline flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                              Consultancy Services
                            </span>
                            <Link
                              href="/#services"
                              onClick={() => setDesktopDropdownOpen(false)}
                              className="text-[12px] font-semibold text-royal hover:underline"
                            >
                              View All
                            </Link>
                          </div>
                          <div className="py-1">
                            {SERVICE_NAV_LINKS.map((service) => {
                              const active = pathname === service.href;
                              return (
                                <Link
                                  key={service.slug}
                                  href={service.href}
                                  onClick={() => setDesktopDropdownOpen(false)}
                                  className={`flex items-center gap-3 px-4 py-2.5 text-[14px] transition-colors ${
                                    active
                                      ? "bg-slate-alt text-royal font-semibold"
                                      : "text-primary hover:bg-slate-surface hover:text-royal"
                                  }`}
                                >
                                  <span className="w-6 h-6 rounded-md bg-slate-surface border border-hairline text-[11px] font-mono font-semibold text-royal flex items-center justify-center shrink-0">
                                    {service.code}
                                  </span>
                                  <span>{service.title}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[14px] font-semibold py-2 transition-colors border-b-2 ${
                    active
                      ? "text-royal border-gold"
                      : "text-primary border-transparent hover:text-royal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/appointment"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-royal hover:bg-navy text-white transition-colors px-5 py-2.5 text-[13px] font-semibold shadow-xs"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-hairline text-primary hover:border-royal transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-x-0 top-[113px] bottom-0 z-50 bg-canvas border-t border-hairline overflow-y-auto"
        >
          <nav
            aria-label="Mobile Navigation"
            className="px-5 py-6 flex flex-col divide-y divide-hairline"
          >
            {MAIN_NAV_LINKS.map((item) => {
              if ("hasDropdown" in item && item.hasDropdown) {
                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`w-full min-h-[48px] flex items-center justify-between text-left text-[15px] font-semibold px-2 rounded-lg transition-colors ${
                        isServiceRoute || servicesOpen
                          ? "text-royal bg-slate-surface"
                          : "text-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {servicesOpen && (
                      <div className="bg-slate-surface rounded-lg border border-hairline ml-2 my-2 flex flex-col divide-y divide-hairline">
                        {SERVICE_NAV_LINKS.map((service) => {
                          const active = pathname === service.href;
                          return (
                            <Link
                              key={service.slug}
                              href={service.href}
                              onClick={() => setMobileOpen(false)}
                              className={`min-h-[44px] px-4 py-2.5 flex items-center gap-3 text-[14px] ${
                                active
                                  ? "text-royal font-semibold"
                                  : "text-secondary hover:text-royal"
                              }`}
                            >
                              <span className="font-mono text-[11px] text-royal font-semibold">
                                {service.code}
                              </span>
                              <span>{service.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[48px] px-2 flex items-center justify-between text-[15px] font-semibold transition-colors ${
                    active ? "text-royal bg-slate-surface rounded-lg" : "text-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            <div className="pt-6 mt-2 space-y-3 border-t border-hairline">
              <Link
                href="/appointment"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] rounded-lg bg-royal text-white flex items-center justify-center gap-2 text-[14px] font-semibold"
              >
                <span>Book Customized Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] rounded-lg border border-royal text-royal flex items-center justify-center gap-2 text-[14px] font-semibold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
