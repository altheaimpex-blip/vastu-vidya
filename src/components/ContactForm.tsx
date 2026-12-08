"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Mail } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "./ModernButtons";

const CONSULT_TYPES = [
  "Residential Vastu Consultation",
  "Commercial / Office Vastu",
  "Industrial / Factory Vastu",
  "Strategic Land Selection",
  "Architectural Planning & Collaboration",
  "General Inquiry",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(CONSULT_TYPES[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dispatched, setDispatched] = useState<string | null>(null);

  const validate = () => {
    if (!name.trim()) return "Please enter your full name.";
    if (!phone.trim() || phone.replace(/[^0-9]/g, "").length < 8)
      return "Please enter a valid WhatsApp or phone number.";
    if (!message.trim()) return "Please add a brief note about your site or inquiry.";
    return null;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      setDispatched(null);
      return;
    }
    setError(null);
    const composed = `Hello ${SITE_CONFIG.founder.name},\n\nName: ${name}\nPhone: ${phone}\nInquiry: ${subject}\nMessage: ${message}`;
    window.open(buildWhatsAppUrl(composed), "_blank", "noopener,noreferrer");
    setDispatched("WhatsApp consultation chat opened with your inquiry details.");
  };

  const handleEmailFallback = () => {
    const err = validate();
    if (err) {
      setError(err);
      setDispatched(null);
      return;
    }
    setError(null);
    const mailSubject = encodeURIComponent(`Vastu Vidya Inquiry: ${subject} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nTopic: ${subject}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.contact.email}?subject=${mailSubject}&body=${body}`;
    setDispatched("Your email client has been opened with the pre-filled inquiry.");
  };

  return (
    <form
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className="rounded-3xl bg-white border border-parchment p-6 sm:p-8 lg:p-10 shadow-sm space-y-5"
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Fastest Response
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian mt-1">
          Send Consultation Brief Directly
        </h2>
        <p className="text-xs sm:text-sm text-graphite mt-1">
          Fill your inquiry below and dispatch it instantaneously via WhatsApp or
          Email to our Nagpur studio.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-crimson/10 border border-crimson/30 px-4 py-3 text-sm text-crimson flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {dispatched && (
        <div
          role="status"
          className="rounded-xl bg-[#128C7E]/10 border border-[#128C7E]/30 px-4 py-3 text-sm text-[#0B5D53] flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{dispatched}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-obsidian mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-obsidian mb-1.5"
          >
            WhatsApp / Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold text-obsidian mb-1.5"
        >
          Consultation Topic
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full min-h-[48px] px-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
        >
          {CONSULT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-obsidian mb-1.5"
        >
          Your Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your site location, project stage, or requirements..."
          className="w-full p-4 rounded-xl border border-parchment bg-ivory text-sm text-ink focus:border-gold focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="btn-sheen min-h-[48px] px-7 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white transition-colors inline-flex items-center justify-center gap-2 text-sm font-semibold shadow-md cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Send Inquiry via WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleEmailFallback}
          className="min-h-[48px] px-6 rounded-full border border-parchment hover:border-obsidian bg-ivory text-obsidian transition-colors inline-flex items-center justify-center gap-2 text-sm font-semibold cursor-pointer"
        >
          <Mail className="w-4 h-4 text-gold-dark" />
          <span>Send via Email</span>
        </button>
      </div>
    </form>
  );
}
