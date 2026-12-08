"use client";

import { useState, useEffect } from "react";
import { X, ArrowUpRight, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "./ModernButtons";

const TOPICS = [
  "Holistic Vastu Counselling",
  "Strategic Land Selection",
  "Architectural Planning & Designing",
  "Vastu Corrections & Remedial Solutions",
  "Professional Collaborations",
];

export function WhatsAppConcierge() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [mode, setMode] = useState<"on-site" | "online">("on-site");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const waUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.founder.name}, I am reaching out from Vastu Vidya regarding: ${topic} (${
      mode === "on-site" ? "On-Site Visit" : "Online Floor-Plan & Video Review"
    }). Please share consultation availability.`
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Direct WhatsApp Consultation"
          className="w-[calc(100vw-2rem)] max-w-sm rounded-3xl bg-white border border-parchment shadow-[0_24px_60px_-15px_rgba(19,24,34,0.32)] overflow-hidden"
        >
          {/* Card Header */}
          <div className="bg-obsidian text-ivory px-5 py-4 flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-light font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Direct WhatsApp Desk</span>
              </div>
              <p className="font-serif text-lg font-semibold mt-0.5">
                Consult {SITE_CONFIG.founder.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp concierge"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Card Body */}
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-graphite mb-2">
                1. Select Service Focus
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`text-left text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                      topic === t
                        ? "bg-obsidian text-ivory border-obsidian font-medium"
                        : "bg-ivory text-graphite border-parchment hover:border-gold"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-graphite mb-2">
                2. Consultation Mode
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode("on-site")}
                  className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    mode === "on-site"
                      ? "border-[#128C7E] bg-[#128C7E]/10 text-[#0B5D53] font-semibold"
                      : "border-parchment text-graphite hover:bg-ivory"
                  }`}
                >
                  On-Site Visit
                  <span className="block text-[10px] opacity-75">
                    Nagpur &amp; Region
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("online")}
                  className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    mode === "online"
                      ? "border-[#128C7E] bg-[#128C7E]/10 text-[#0B5D53] font-semibold"
                      : "border-parchment text-graphite hover:bg-ivory"
                  }`}
                >
                  Online Review
                  <span className="block text-[10px] opacity-75">
                    Floor Plan &amp; Video
                  </span>
                </button>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen w-full flex items-center justify-center gap-2 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white py-3.5 px-5 text-sm font-semibold shadow-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Continue to WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <p className="text-[11px] text-center text-muted">
              Direct line: {SITE_CONFIG.contact.whatsappDisplay}
            </p>
          </div>
        </div>
      )}

      {/* Floating Concierge Pill Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open Direct WhatsApp Consultation Desk"
        className="btn-sheen relative inline-flex items-center gap-2.5 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white pl-4 pr-5 py-3.5 text-sm font-semibold shadow-[0_14px_34px_-8px_rgba(18,140,126,0.6)] border border-white/20 transition-all duration-300 active:scale-95 cursor-pointer"
      >
        <span className="relative flex items-center justify-center">
          {!open && (
            <span className="wa-pulse-ring absolute inset-0 rounded-full bg-[#25D366]/70" />
          )}
          <WhatsAppIcon className="w-5 h-5" />
        </span>
        <span className="hidden sm:inline">WhatsApp Consult</span>
      </button>
    </div>
  );
}
