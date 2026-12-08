"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FIVE_ELEMENTS, FIVE_PILLARS } from "@/data/vastu-content";

export function PillarsExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = FIVE_PILLARS[activeIndex];

  return (
    <section className="bg-slate-surface py-16 sm:py-24 border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-alt border border-hairline px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-royal mb-3">
              Analytical Framework
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              The 5 Pillars of Vastu Vidya
            </h2>
          </div>
          <p className="max-w-md text-[15px] text-secondary leading-relaxed">
            Vastu Vidya brings abundance, prosperity, and joy to humanity
            through the collective use of five fundamental pillars.
          </p>
        </header>

        {/* Corporate Pill/Tab Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          {FIVE_PILLARS.map((pillar, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={pillar.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  active
                    ? "bg-navy text-white border-navy shadow-md"
                    : "bg-canvas hover:border-royal text-primary border-hairline shadow-2xs"
                }`}
              >
                <span
                  className={`block text-[11px] font-mono font-semibold uppercase tracking-[0.12em] ${
                    active ? "text-gold" : "text-muted"
                  }`}
                >
                  Pillar {pillar.number}
                </span>
                <span className="mt-1.5 block text-[15px] font-bold leading-snug">
                  {pillar.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detail Panel */}
        <div className="bg-canvas rounded-2xl border border-hairline shadow-sm p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-royal mb-1.5">
                Pillar {activePillar.number} · {activePillar.subtitle}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-primary">
                {activePillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-secondary">
                {activePillar.description}
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-slate-surface px-4 py-2 text-[12px] font-semibold text-navy">
                <span className="w-2 h-2 rounded-full bg-gold" />
                {activePillar.tag}
              </span>
            </div>
          </div>

          {activeIndex === 0 && (
            <div className="mt-8 pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {FIVE_ELEMENTS.map((el) => (
                <div
                  key={el.name}
                  className="bg-slate-surface rounded-xl border border-hairline p-5 flex flex-col items-start gap-3"
                >
                  <div className="w-12 h-12 rounded-lg bg-canvas border border-hairline flex items-center justify-center p-2">
                    <Image
                      src={el.iconPath}
                      alt={`${el.name} (${el.sanskrit}) element icon`}
                      width={36}
                      height={36}
                      className="w-9 h-9 object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-primary">
                      {el.name}
                    </h4>
                    <p className="text-[11px] font-semibold text-royal uppercase tracking-[0.08em]">
                      {el.sanskrit}
                    </p>
                    <p className="mt-2 text-[13px] text-secondary leading-relaxed">
                      {el.shortDesc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
