"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  Factory,
  Home,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "./ModernButtons";

interface ScopeOption {
  id: string;
  title: string;
  subtitle: string;
  deliverables: string[];
  icon: "home" | "building" | "factory" | "compass";
}

const CONSULTATION_SCOPES: ScopeOption[] = [
  {
    id: "residential",
    title: "Residential Vastu",
    subtitle: "Apartments, Bungalows, Villas & Row Houses",
    deliverables: [
      "Orientation & directional zoning audit",
      "Entrance, kitchen, bedroom & Brahmasthan alignment",
      "Non-destructive architectural & elemental remedies",
    ],
    icon: "home",
  },
  {
    id: "commercial",
    title: "Commercial Vastu",
    subtitle: "Offices, Clinics, Retail, Showrooms & Hospitality",
    deliverables: [
      "Workstation, reception & leadership zone planning",
      "Customer flow, entrance & cash-zone optimization",
      "Spatial alignment for productivity and clarity",
    ],
    icon: "building",
  },
  {
    id: "industrial",
    title: "Industrial Vastu",
    subtitle: "Factories, Warehouses, Manufacturing & Plant Layouts",
    deliverables: [
      "Master site zoning, raw material & dispatch flow",
      "Heavy machinery, furnace/power & water placement",
      "Scalable industrial Vastu engineering review",
    ],
    icon: "factory",
  },
  {
    id: "planning",
    title: "Land Selection & Master Design",
    subtitle: "Pre-Purchase Plot Evaluation & New Architectural Planning",
    deliverables: [
      "Plot geometry, slope, road-hit & surroundings audit",
      "Architectural zoning & Vastu Purush Mandala grid integration",
      "Collaboration with your project team from concept stage",
    ],
    icon: "compass",
  },
];

const TIME_SLOTS = [
  "Morning (10:30 AM – 1:00 PM)",
  "Afternoon (2:30 PM – 5:00 PM)",
  "Evening (5:30 PM – 7:30 PM)",
];

function ScopeIcon({ icon }: { icon: ScopeOption["icon"] }) {
  switch (icon) {
    case "home":
      return <Home className="w-5 h-5 text-gold-dark" aria-hidden="true" />;
    case "building":
      return <Building2 className="w-5 h-5 text-gold-dark" aria-hidden="true" />;
    case "factory":
      return <Factory className="w-5 h-5 text-gold-dark" aria-hidden="true" />;
    case "compass":
      return <Compass className="w-5 h-5 text-gold-dark" aria-hidden="true" />;
  }
}

export function AppointmentWizard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedScope, setSelectedScope] = useState<string>("residential");
  const [format, setFormat] = useState<"on-site" | "online">("on-site");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [preferredSlot, setPreferredSlot] = useState<string>(TIME_SLOTS[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Nagpur");
  const [area, setArea] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const activeScope =
    CONSULTATION_SCOPES.find((s) => s.id === selectedScope) ??
    CONSULTATION_SCOPES[0];

  const buildWhatsAppMessage = () => {
    const lines = [
      `Hello ${SITE_CONFIG.founder.name},`,
      `I would like to request a customized Vastu Vidya consultation:`,
      `• Service: ${activeScope.title}`,
      `• Format: ${
        format === "on-site"
          ? "On-Site Visit"
          : "Online Floor-Plan & Video Review"
      }`,
      preferredDate ? `• Preferred Date: ${preferredDate}` : null,
      `• Preferred Time: ${preferredSlot}`,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      city.trim() ? `• Site City/Locality: ${city.trim()}` : null,
      area.trim() ? `• Approx. Area: ${area.trim()}` : null,
      notes.trim() ? `• Project Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    return `${SITE_CONFIG.contact.whatsappHref}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!phone.trim() || phone.replace(/\D/g, "").length < 8) {
      nextErrors.phone = "Please enter a valid WhatsApp / phone number.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl bg-white border border-parchment shadow-sm overflow-hidden">
      {/* Step Progress Header */}
      <div className="grid grid-cols-3 border-b border-parchment bg-vellum/60 text-xs font-semibold">
        {[
          { num: 1, label: "01 · Scope" },
          { num: 2, label: "02 · Schedule" },
          { num: 3, label: "03 · Details" },
        ].map((item) => {
          const isCurrent = step === item.num;
          const isDone = step > item.num || submitted;
          return (
            <button
              key={item.num}
              type="button"
              disabled={item.num > step && !submitted}
              onClick={() => {
                if (!submitted && item.num <= step) {
                  setStep(item.num as 1 | 2 | 3);
                }
              }}
              className={`py-4 px-3 text-center border-r last:border-r-0 border-parchment transition-colors cursor-pointer ${
                isCurrent
                  ? "bg-obsidian text-ivory"
                  : isDone
                    ? "text-gold-dark bg-ivory"
                    : "text-muted"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-10">
        {submitted ? (
          <div className="py-6 text-center max-w-xl mx-auto space-y-6">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-vellum border border-parchment flex items-center justify-center">
              <CheckCircle2
                className="w-7 h-7 text-[#128C7E]"
                aria-hidden="true"
              />
            </div>
            <div>
              <span className="inline-flex items-center rounded-full bg-vellum border border-parchment px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                Consultation Summary Ready
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-obsidian">
                Confirm via WhatsApp
              </h2>
              <p className="mt-3 text-sm sm:text-base text-graphite leading-relaxed">
                Your customized inquiry for{" "}
                <strong className="text-obsidian">{activeScope.title}</strong>{" "}
                is ready. Send your details directly to{" "}
                {SITE_CONFIG.founder.name} on WhatsApp (
                {SITE_CONFIG.contact.whatsappDisplay}).
              </p>
            </div>

            <div className="rounded-2xl bg-ivory border border-parchment p-5 text-left text-sm space-y-2">
              <p>
                <span className="font-semibold text-muted mr-2">Scope:</span>
                <span className="font-semibold text-obsidian">
                  {activeScope.title} (Customized)
                </span>
              </p>
              <p>
                <span className="font-semibold text-muted mr-2">Format:</span>
                <span className="text-obsidian">
                  {format === "on-site"
                    ? "On-Site Visit"
                    : "Online Floor-Plan & Video Review"}
                </span>
              </p>
              {preferredDate && (
                <p>
                  <span className="font-semibold text-muted mr-2">
                    Preferred Slot:
                  </span>
                  <span className="text-obsidian">
                    {preferredDate} · {preferredSlot}
                  </span>
                </p>
              )}
              <p>
                <span className="font-semibold text-muted mr-2">Client:</span>
                <span className="text-obsidian">
                  {name} ({phone}) — {city}
                </span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={buildWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen w-full sm:w-auto min-h-[48px] px-7 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white transition-colors inline-flex items-center justify-center gap-2 text-sm font-semibold shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Request on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                }}
                className="w-full sm:w-auto min-h-[48px] px-6 rounded-full border border-parchment hover:border-obsidian text-obsidian hover:bg-ivory transition-colors text-sm font-semibold cursor-pointer"
              >
                Edit Details
              </button>
            </div>
          </div>
        ) : step === 1 ? (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-parchment pb-5">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
                  Select Consultation Scope
                </h2>
                <p className="mt-1 text-sm text-graphite">
                  Every assignment is tailored to site conditions, drawings, and
                  architectural scope.
                </p>
              </div>
              <span className="rounded-full text-[11px] font-semibold uppercase tracking-wider text-gold-dark bg-vellum border border-parchment px-3.5 py-1.5 self-start">
                Customized Engagement
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CONSULTATION_SCOPES.map((option) => {
                const active = selectedScope === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedScope(option.id)}
                    className={`text-left p-6 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
                      active
                        ? "border-gold bg-ivory ring-2 ring-gold/25 shadow-xs"
                        : "border-parchment bg-white hover:border-gold/60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-vellum border border-parchment flex items-center justify-center">
                          <ScopeIcon icon={option.icon} />
                        </div>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                            active
                              ? "bg-obsidian text-ivory"
                              : "bg-vellum text-muted"
                          }`}
                        >
                          {active ? "Selected" : "Select"}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-obsidian">
                        {option.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted">
                        {option.subtitle}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-xs text-graphite border-t border-parchment pt-3">
                        {option.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-gold-dark font-bold mt-0.5">
                              &bull;
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-sheen min-h-[48px] px-8 rounded-full bg-obsidian hover:bg-[#1E2636] text-ivory transition-colors inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
              >
                <span>Continue to Schedule</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : step === 2 ? (
          <div className="space-y-8">
            <div className="border-b border-parchment pb-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
                Consultation Format &amp; Preferred Time
              </h2>
              <p className="mt-1 text-sm text-graphite">
                Selected Scope:{" "}
                <strong className="text-obsidian">{activeScope.title}</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormat("on-site")}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  format === "on-site"
                    ? "border-gold bg-ivory ring-2 ring-gold/25"
                    : "border-parchment hover:border-gold/60"
                }`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                  Option A
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-obsidian">
                  On-Site Visit (Nagpur &amp; Region)
                </p>
                <p className="mt-1.5 text-xs text-graphite">
                  Physical site inspection, compass verification, and on-ground
                  spatial evaluation.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setFormat("online")}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  format === "online"
                    ? "border-gold bg-ivory ring-2 ring-gold/25"
                    : "border-parchment hover:border-gold/60"
                }`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                  Option B
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-obsidian">
                  Online Floor-Plan &amp; Video Review
                </p>
                <p className="mt-1.5 text-xs text-graphite">
                  Share CAD/PDF floor plans and compass orientation remotely via
                  WhatsApp &amp; video call.
                </p>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="preferred-date"
                  className="block text-xs font-semibold text-obsidian mb-2"
                >
                  Preferred Date (Optional)
                </label>
                <div className="relative">
                  <Calendar
                    className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="preferred-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="preferred-slot"
                  className="block text-xs font-semibold text-obsidian mb-2"
                >
                  Preferred Time Window
                </label>
                <select
                  id="preferred-slot"
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[48px] px-6 rounded-full border border-parchment hover:border-obsidian text-obsidian inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-sheen min-h-[48px] px-8 rounded-full bg-obsidian hover:bg-[#1E2636] text-ivory transition-colors inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
              >
                <span>Continue to Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="border-b border-parchment pb-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
                Your &amp; Site Details
              </h2>
              <p className="mt-1 text-sm text-graphite">
                {activeScope.title} ·{" "}
                {format === "on-site" ? "On-Site Visit" : "Online Review"}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="appt-name"
                  className="block text-xs font-semibold text-obsidian mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="appt-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-crimson">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="appt-phone"
                  className="block text-xs font-semibold text-obsidian mb-2"
                >
                  WhatsApp / Phone Number *
                </label>
                <input
                  id="appt-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-crimson">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="appt-city"
                  className="block text-xs font-semibold text-obsidian mb-2"
                >
                  Site City / Locality
                </label>
                <input
                  id="appt-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Abhyankar Nagar, Nagpur"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="appt-area"
                  className="block text-xs font-semibold text-obsidian mb-2"
                >
                  Approximate Plot / Built-up Area
                </label>
                <input
                  id="appt-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g., 2,400 sq. ft."
                  className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="appt-notes"
                className="block text-xs font-semibold text-obsidian mb-2"
              >
                Project Stage &amp; Requirements
              </label>
              <textarea
                id="appt-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="New construction, plot selection, existing home/office review, etc."
                className="w-full p-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[48px] px-6 rounded-full border border-parchment hover:border-obsidian text-obsidian inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="btn-sheen min-h-[48px] px-8 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white transition-colors inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
              >
                <span>Prepare Consultation Request</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
