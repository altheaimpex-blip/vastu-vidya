"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Compass, Flame, Layers, Sparkles, Clock, Pause, Play } from "lucide-react";
import { FIVE_PILLARS } from "@/data/vastu-content";

const PETALS = [
  {
    ...FIVE_PILLARS[1],
    number: "01",
    fill: "#062E32",
    textColor: "#FFFFFF",
    // Top-left petal
    path: "M 243 200 L 243 44 Q 243 26 226 36 L 46 164 Q 30 176 48 184 L 204 234 Z",
    numPos: { x: 204, y: 88 },
    labelPos: { x: 162, y: 150 },
    offset: { x: -5, y: -5 },
    shortLines: ["Vastu Purush", "Mandala"],
    icon: Compass,
  },
  {
    ...FIVE_PILLARS[0],
    number: "02",
    fill: "#EF3E36",
    textColor: "#FFFFFF",
    // Top-right petal
    path: "M 257 200 L 296 234 L 452 184 Q 470 176 454 164 L 274 36 Q 257 26 257 44 Z",
    numPos: { x: 296, y: 88 },
    labelPos: { x: 334, y: 150 },
    offset: { x: 5, y: -5 },
    shortLines: ["Panch Maha", "Tatva"],
    icon: Flame,
  },
  {
    ...FIVE_PILLARS[2],
    number: "03",
    fill: "#A7795E",
    textColor: "#FFFFFF",
    // Bottom-right petal (Kaal Sutra, brown)
    path: "M 294 246 L 266 296 L 382 446 Q 394 462 402 444 L 468 214 Q 474 196 456 202 Z",
    numPos: { x: 432, y: 244 },
    labelPos: { x: 360, y: 312 },
    offset: { x: 6, y: 4 },
    shortLines: ["Kaal", "Sutra"],
    icon: Clock,
  },
  {
    ...FIVE_PILLARS[3],
    number: "04",
    fill: "#7AC4B6",
    textColor: "#FFFFFF",
    // Bottom center petal (Yog Sutra, aqua green)
    path: "M 206 300 L 294 300 L 368 446 Q 376 462 358 462 L 142 462 Q 124 462 132 446 Z",
    numPos: { x: 250, y: 440 },
    labelPos: { x: 250, y: 366 },
    offset: { x: 0, y: 7 },
    shortLines: ["Yog", "Sutra"],
    icon: Layers,
  },
  {
    ...FIVE_PILLARS[4],
    number: "05",
    fill: "#0A7472",
    textColor: "#FFFFFF",
    // Bottom-left petal
    path: "M 206 246 L 44 202 Q 26 196 32 214 L 98 444 Q 106 462 118 446 L 234 296 Z",
    numPos: { x: 84, y: 254 },
    labelPos: { x: 138, y: 316 },
    offset: { x: -6, y: 4 },
    shortLines: ["Tantra", "Sutra"],
    icon: Sparkles,
  },
];

export function VastuMandalaExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const active = PETALS[activeIndex] || PETALS[0];
  const ActiveIcon = active.icon;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PETALS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setAutoPlay(false);
  };

  return (
    <div className="rounded-3xl bg-white border border-parchment shadow-[0_20px_60px_-24px_rgba(19,24,34,0.14)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive 5-Petal Infographic */}
        <div className="lg:col-span-7 bg-archival-grid bg-ivory p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-parchment">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold-dark">
                Interactive Spatial Blueprint
              </span>
              <h3 className="font-serif text-2xl font-semibold text-obsidian mt-0.5">
                The 5 Pillars of Vastu Vidya
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              aria-label={autoPlay ? "Pause auto-tour" : "Play auto-tour"}
              className="inline-flex items-center gap-1.5 rounded-full bg-vellum hover:bg-parchment/70 px-3 py-1.5 text-xs font-medium text-obsidian border border-parchment transition-colors cursor-pointer"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3 h-3 text-gold-dark" />
                  <span>Auto-tour</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-gold-dark" />
                  <span>Tap any pillar</span>
                </>
              )}
            </button>
          </div>

          {/* Dynamic 5-Segment Pentagon Diagram */}
          <div className="relative w-full max-w-[460px] mx-auto py-2">
            <svg
              viewBox="0 0 500 490"
              className="w-full h-auto overflow-visible select-none"
              role="img"
              aria-label="Interactive 5 Pillars of Vastu Vidya diagram"
            >
              <defs>
                <filter
                  id="petalShadow"
                  x="-15%"
                  y="-15%"
                  width="130%"
                  height="130%"
                >
                  <feDropShadow
                    dx="0"
                    dy="8"
                    stdDeviation="8"
                    floodColor="#131822"
                    floodOpacity="0.16"
                  />
                </filter>
                <filter
                  id="petalActiveShadow"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feDropShadow
                    dx="0"
                    dy="14"
                    stdDeviation="12"
                    floodColor="#131822"
                    floodOpacity="0.28"
                  />
                </filter>
              </defs>

              {/* Rotating Sacred Geometry Orbit Ring */}
              <g className="animate-slow-orbit pointer-events-none">
                <circle
                  cx="250"
                  cy="248"
                  r="232"
                  fill="none"
                  stroke="#B68D40"
                  strokeOpacity="0.28"
                  strokeWidth="1.25"
                  strokeDasharray="6 8"
                />
                <circle cx="250" cy="16" r="3" fill="#B68D40" fillOpacity="0.5" />
                <circle cx="482" cy="248" r="3" fill="#B68D40" fillOpacity="0.5" />
                <circle cx="250" cy="480" r="3" fill="#B68D40" fillOpacity="0.5" />
                <circle cx="18" cy="248" r="3" fill="#B68D40" fillOpacity="0.5" />
              </g>

              {PETALS.map((petal, idx) => {
                const selected = idx === activeIndex;
                return (
                  <g
                    key={petal.number}
                    onClick={() => handleSelect(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelect(idx);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect Pillar ${petal.number}: ${petal.title}`}
                    aria-pressed={selected}
                    style={{
                      transformOrigin: "250px 250px",
                      transform: selected
                        ? `translate(${petal.offset.x}px, ${petal.offset.y}px) scale(1.04)`
                        : "translate(0px, 0px) scale(1)",
                      opacity: selected ? 1 : 0.9,
                      transition:
                        "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
                    }}
                    className="cursor-pointer focus:outline-none hover:opacity-100"
                    filter={
                      selected
                        ? "url(#petalActiveShadow)"
                        : "url(#petalShadow)"
                    }
                  >
                    <path
                      d={petal.path}
                      fill={petal.fill}
                      stroke={selected ? "#B68D40" : "rgba(19,24,34,0.08)"}
                      strokeWidth={selected ? "3" : "1"}
                    />
                    <text
                      x={petal.numPos.x}
                      y={petal.numPos.y}
                      textAnchor="middle"
                      fontSize="24"
                      fontWeight="700"
                      fill={petal.textColor}
                    >
                      {petal.number}
                    </text>
                    <text
                      x={petal.labelPos.x}
                      y={petal.labelPos.y}
                      textAnchor="middle"
                      fontSize="20"
                      fontWeight="700"
                      fill={petal.textColor}
                    >
                      {petal.shortLines.map((line, lIdx) => (
                        <tspan
                          key={line}
                          x={petal.labelPos.x}
                          dy={lIdx === 0 ? "0" : "23"}
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              })}

              {/* Center Medallion Halo + White Circle */}
              <circle
                cx="250"
                cy="248"
                r="82"
                fill="none"
                stroke="#B68D40"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                className="animate-pulse pointer-events-none"
              />
              <g filter="url(#petalActiveShadow)">
                <circle
                  cx="250"
                  cy="248"
                  r="74"
                  fill="#FFFFFF"
                  stroke="#E8DFCE"
                  strokeWidth="2"
                />
              </g>
            </svg>

            {/* Crisp Vastu Vidya Logo centered inside the white circle */}
            <div
              className="pointer-events-none absolute left-1/2 top-[50.6%] -translate-x-1/2 -translate-y-1/2 w-[108px] h-[108px] rounded-full flex items-center justify-center p-2"
              aria-hidden="true"
            >
              <Image
                src="/images/vastuvidya-logo.png"
                alt="Vastu Vidya"
                width={96}
                height={96}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right Analysis Card (with smooth reveal animation per pillar) */}
        <div
          key={active.number}
          className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white animate-pillar-reveal"
        >
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-2xl bg-vellum px-4 py-2 text-obsidian mb-6">
              <ActiveIcon className="w-4 h-4 text-gold-dark" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Pillar {active.number} Analysis
              </span>
            </div>

            <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
              {active.title}
            </h4>
            <p className="text-sm font-semibold text-gold-dark mt-1">
              {active.subtitle}
            </p>

            <p className="text-graphite text-sm sm:text-base leading-relaxed mt-5">
              {active.description}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-parchment space-y-3">
            <div className="text-xs text-muted">
              Vastu Vidya brings abundance, prosperity, and joy through the
              harmonious integration of all five pillars.
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-obsidian">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1.5 border border-parchment">
                ◆ {active.tag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
