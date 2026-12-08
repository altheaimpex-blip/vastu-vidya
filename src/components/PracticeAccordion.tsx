"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/vastu-content";

export function PracticeAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {ABOUT_CONTENT.milestonesAccordion.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.period}
            className="bg-white rounded-2xl border border-parchment overflow-hidden shadow-xs"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className={`w-full py-5 px-5 sm:px-6 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                isOpen
                  ? "bg-obsidian text-ivory"
                  : "bg-white text-obsidian hover:bg-ivory"
              }`}
            >
              <div>
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    isOpen ? "text-gold-light" : "text-gold-dark"
                  }`}
                >
                  {item.period}
                </span>
                <span className="mt-1 block font-serif text-lg sm:text-xl font-semibold">
                  {item.title}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-gold-light" : "text-obsidian"
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div className="p-5 sm:p-6 bg-ivory border-t border-parchment">
                <div className="rounded-xl border border-parchment bg-white divide-y divide-parchment overflow-hidden">
                  {item.rows.map((row) => (
                    <div
                      key={row.aspect}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 p-4 text-sm"
                    >
                      <div className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                        {row.aspect}
                      </div>
                      <div className="sm:col-span-8 text-graphite leading-relaxed">
                        {row.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
