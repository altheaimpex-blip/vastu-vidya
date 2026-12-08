"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, CalendarCheck, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function MobileActionBar() {
  const pathname = usePathname();
  const isAppointment = pathname === "/appointment";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-canvas/95 backdrop-blur-md border-t border-hairline shadow-lg px-3 py-2 flex items-center gap-2">
      <a
        href={SITE_CONFIG.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-h-[44px] rounded-lg border border-royal text-royal flex items-center justify-center gap-2 text-[13px] font-semibold"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {!isAppointment && (
        <Link
          href="/appointment"
          className="flex-[1.3] min-h-[44px] rounded-lg bg-royal text-white flex items-center justify-center gap-2 text-[13px] font-semibold"
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          <span>Book Consultation</span>
        </Link>
      )}

      <button
        type="button"
        aria-label="Scroll back to top"
        onClick={scrollToTop}
        className="w-11 min-h-[44px] rounded-lg bg-slate-surface border border-hairline text-primary flex items-center justify-center shrink-0"
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
