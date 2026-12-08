"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, Flame, Layers, Sparkles, Clock } from "lucide-react";
import { FIVE_ELEMENTS, FIVE_PILLARS } from "@/data/vastu-content";

const PILLAR_ZONES = [
  {
    ...FIVE_PILLARS[0],
    cx: 280,
    cy: 48,
    zoneLabel: "NORTH-EAST · ELEMENTAL SOURCE",
    icon: Flame,
  },
  {
    ...FIVE_PILLARS[1],
    cx: 280,
    cy: 132,
    zoneLabel: "BRAHMASTHAN · 45 ENERGY FIELDS",
    icon: Compass,
  },
  {
    ...FIVE_PILLARS[2],
    cx: 410,
    cy: 132,
    zoneLabel: "EAST · SURYA & TIME CYCLES",
    icon: Clock,
  },
  {
    ...FIVE_PILLARS[3],
    cx: 150,
    cy: 132,
    zoneLabel: "WEST · NADI FLOW CHANNELS",
    icon: Layers,
  },
  {
    ...FIVE_PILLARS[4],
    cx: 280,
    cy: 214,
    zoneLabel: "SOUTH-WEST · MANIFESTATION",
    icon: Sparkles,
  },
];

export function VastuMandalaExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = PILLAR_ZONES[activeIndex] || PILLAR_ZONES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-parchment shadow-[0_20px_60px_-24px_rgba(19,24,34,0.14)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Vastu Mandala Blueprint */}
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
              <span className="hidden sm:inline-flex items-center rounded-full bg-vellum px-3 py-1 text-xs font-medium text-graphite border border-parchment">
                Click any pillar (01–05)
              </span>
            </div>

            {/* Precision SVG Vastu Purush Mandala Diagram */}
            <div className="relative w-full py-2">
              <svg
                viewBox="0 0 560 264"
                className="w-full h-auto overflow-visible select-none"
                role="img"
                aria-label="Interactive Vastu Purush Mandala diagram showing 5 foundational pillars"
              >
                {/* Outer Mandala Frame */}
                <rect
                  x="110"
                  y="24"
                  width="340"
                  height="216"
                  rx="8"
                  fill="#FFFFFF"
                  fillOpacity="0.65"
                  stroke="#B68D40"
                  strokeOpacity="0.55"
                  strokeWidth="1.6"
                />
                {/* 3x3 Vastu Grid Divisions */}
                <line
                  x1="223"
                  y1="24"
                  x2="223"
                  y2="240"
                  stroke="#B68D40"
                  strokeOpacity="0.35"
                  strokeDasharray="4 4"
                />
                <line
                  x1="337"
                  y1="24"
                  x2="337"
                  y2="240"
                  stroke="#B68D40"
                  strokeOpacity="0.35"
                  strokeDasharray="4 4"
                />
                <line
                  x1="110"
                  y1="96"
                  x2="450"
                  y2="96"
                  stroke="#B68D40"
                  strokeOpacity="0.35"
                  strokeDasharray="4 4"
                />
                <line
                  x1="110"
                  y1="168"
                  x2="450"
                  y2="168"
                  stroke="#B68D40"
                  strokeOpacity="0.35"
                  strokeDasharray="4 4"
                />
                {/* Diagonal Nadi & Cosmic Axes */}
                <path
                  pathLength={1}
                  d="M110 24 L450 240 M450 24 L110 240"
                  stroke="#131822"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                  className="animate-draw-signature"
                />
                {/* Central Brahmasthan */}
                <rect
                  x="223"
                  y="96"
                  width="114"
                  height="72"
                  fill="#B68D40"
                  fillOpacity="0.09"
                  stroke="#B68D40"
                  strokeWidth="1.5"
                />

                {/* Compass Cardinal Labels */}
                <text
                  x="280"
                  y="14"
                  textAnchor="middle"
                  fill="#8A6520"
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="1.6"
                >
                  NORTH · KUBERA / WATER
                </text>
                <text
                  x="280"
                  y="258"
                  textAnchor="middle"
                  fill="#8A6520"
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="1.6"
                >
                  SOUTH · YAMA / STABILITY
                </text>
                <text
                  x="462"
                  y="135"
                  fill="#8A6520"
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="1.4"
                >
                  EAST
                </text>
                <text
                  x="98"
                  y="135"
                  textAnchor="end"
                  fill="#8A6520"
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="1.4"
                >
                  WEST
                </text>

                {/* Interactive Hotspots */}
                {PILLAR_ZONES.map((zone, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <g
                      key={zone.number}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect Pillar ${zone.number}: ${zone.title}`}
                      aria-pressed={selected}
                      className="cursor-pointer focus:outline-none"
                    >
                      {selected && (
                        <circle
                          cx={zone.cx}
                          cy={zone.cy}
                          r="23"
                          fill="#B68D40"
                          fillOpacity="0.2"
                        />
                      )}
                      <circle
                        cx={zone.cx}
                        cy={zone.cy}
                        r="15"
                        fill={selected ? "#131822" : "#FFFFFF"}
                        stroke={selected ? "#B68D40" : "#131822"}
                        strokeWidth="2"
                      />
                      <text
                        x={zone.cx}
                        y={zone.cy + 4}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill={selected ? "#FAF7F2" : "#131822"}
                      >
                        {zone.number}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Selector Pills */}
            <div className="flex flex-wrap gap-2 pt-3">
              {PILLAR_ZONES.map((z, idx) => (
                <button
                  key={z.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "bg-obsidian text-ivory border-obsidian"
                      : "bg-white text-graphite border-parchment hover:border-gold"
                  }`}
                >
                  {z.number}. {z.title}
                </button>
              ))}
            </div>
          </div>

          {/* Right Analysis Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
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
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1.5 border border-parchment">
                  {active.zoneLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pancha Tatva (Five Great Elements) Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {FIVE_ELEMENTS.map((el) => (
          <div
            key={el.name}
            className="rounded-2xl bg-white border border-parchment p-5 flex flex-col items-start gap-3 hover:border-gold/55 transition-colors shadow-xs"
          >
            <div className="w-12 h-12 rounded-2xl bg-ivory border border-parchment flex items-center justify-center p-2">
              <Image
                src={el.iconPath}
                alt={`${el.name} (${el.sanskrit}) element icon`}
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h4 className="font-serif text-xl font-semibold text-obsidian">
                  {el.name}
                </h4>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                  {el.sanskrit}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-graphite leading-relaxed">
                {el.serviceDesc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
