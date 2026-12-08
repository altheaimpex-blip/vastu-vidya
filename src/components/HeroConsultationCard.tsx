"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Factory,
  Home,
  MapPin,
  MessageCircle,
  Video,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const PREMISES_OPTIONS = [
  { id: "Residential", label: "Residential", icon: Home },
  { id: "Commercial", label: "Commercial", icon: Building2 },
  { id: "Industrial", label: "Industrial", icon: Factory },
  { id: "Land & Planning", label: "Land / Plot", icon: Compass },
] as const;

export function HeroConsultationCard() {
  const [premise, setPremise] = useState<string>("Residential");
  const [mode, setMode] = useState<"On-Site Visit" | "Online Plan Review">(
    "Online Plan Review"
  );

  const whatsappUrl = `${SITE_CONFIG.contact.whatsappHref}?text=${encodeURIComponent(
    `Hello ${SITE_CONFIG.founder.name}, I would like to inquire about a ${premise} Vastu consultation (${mode}).`
  )}`;

  return (
    <div className="bg-canvas text-primary rounded-2xl border border-hairline shadow-2xl p-6 sm:p-7 space-y-5">
      <div className="flex items-start justify-between gap-3 pb-4 border-b border-hairline">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-royal">
            Quick Consultation Desk
          </span>
          <h2 className="mt-1 text-[18px] sm:text-[20px] font-bold text-primary">
            Not sure how your space aligns?
          </h2>
          <p className="mt-1 text-[13px] text-secondary">
            Select your premises and consultation mode to get started.
          </p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-slate-surface border border-hairline flex items-center justify-center shrink-0">
          <Compass className="w-5 h-5 text-royal" aria-hidden="true" />
        </div>
      </div>

      {/* Premises selector */}
      <div className="space-y-2">
        <p className="text-[12px] font-semibold text-secondary">
          1. Property Category
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {PREMISES_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = premise === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPremise(opt.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-left text-[13px] font-semibold transition-all ${
                  active
                    ? "bg-navy text-white border-navy shadow-xs"
                    : "bg-slate-surface text-primary border-hairline hover:border-royal"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? "text-gold" : "text-royal"
                  }`}
                  aria-hidden="true"
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode selector */}
      <div className="space-y-2">
        <p className="text-[12px] font-semibold text-secondary">
          2. Preferred Consultation Format
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setMode("Online Plan Review")}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-[13px] font-semibold transition-all ${
              mode === "Online Plan Review"
                ? "bg-slate-alt text-royal border-royal"
                : "bg-canvas text-secondary border-hairline hover:border-strong"
            }`}
          >
            <Video className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Online Map Review</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("On-Site Visit")}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-[13px] font-semibold transition-all ${
              mode === "On-Site Visit"
                ? "bg-slate-alt text-royal border-royal"
                : "bg-canvas text-secondary border-hairline hover:border-strong"
            }`}
          >
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>On-Site Visit</span>
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-2 space-y-2.5">
        <Link
          href="/appointment"
          className="w-full min-h-[46px] rounded-lg bg-royal hover:bg-navy text-white transition-colors flex items-center justify-center gap-2 text-[14px] font-semibold shadow-xs"
        >
          <span>Continue to Appointment Form</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[46px] rounded-lg border border-hairline bg-slate-surface hover:border-royal text-primary transition-colors flex items-center justify-center gap-2 text-[13px] font-semibold"
        >
          <MessageCircle className="w-4 h-4 text-royal" aria-hidden="true" />
          <span>Ask directly on WhatsApp</span>
        </a>
      </div>

      <p className="text-[11px] text-muted text-center">
        Floor-plan &amp; directional review available for Nagpur, Pan-India &amp;
        international clients.
      </p>
    </div>
  );
}
