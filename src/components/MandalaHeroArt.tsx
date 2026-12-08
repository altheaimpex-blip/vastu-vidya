"use client";

import React, { useState } from "react";

interface MandalaZone {
  id: string;
  direction: string;
  deity: string;
  element: string;
  principle: string;
  x: number;
  y: number;
}

const MANDALA_ZONES: MandalaZone[] = [
  {
    id: "NW",
    direction: "North-West (Vayavya)",
    deity: "Vayu · Air",
    element: "Movement & Relationships",
    principle: "Supports circulation, guest spaces, and dynamic social flow.",
    x: 60,
    y: 60,
  },
  {
    id: "N",
    direction: "North (Uttara)",
    deity: "Kubera · Water / Flow",
    element: "Prosperity & Clarity",
    principle: "Openness and daylight invite growth, focus, and financial equilibrium.",
    x: 170,
    y: 60,
  },
  {
    id: "NE",
    direction: "North-East (Ishanya)",
    deity: "Ishana · Water + Space",
    element: "Wisdom & Lightness",
    principle: "Sacred zone kept uncluttered, bright, and tranquil for meditation and clarity.",
    x: 280,
    y: 60,
  },
  {
    id: "W",
    direction: "West (Paschima)",
    deity: "Varuna · Space / Water",
    element: "Stability & Gains",
    principle: "Balanced massing reinforces evening calm, dining, and sustained output.",
    x: 60,
    y: 170,
  },
  {
    id: "CENTER",
    direction: "Brahmasthan (Center)",
    deity: "Brahma · Akasha (Space)",
    element: "Cosmic Axis",
    principle: "The unobstructed heart of the plan connecting earth energy with sky light.",
    x: 170,
    y: 170,
  },
  {
    id: "E",
    direction: "East (Purva)",
    deity: "Indra / Surya · Solar",
    element: "Vitality & Dawn",
    principle: "Welcomes morning solar radiation for health, vitality, and fresh beginnings.",
    x: 280,
    y: 170,
  },
  {
    id: "SW",
    direction: "South-West (Nairutya)",
    deity: "Nirrti · Earth",
    element: "Anchor & Strength",
    principle: "Highest structural mass and grounding for leadership, rest, and stability.",
    x: 60,
    y: 280,
  },
  {
    id: "S",
    direction: "South (Dakshina)",
    deity: "Yama · Earth / Discipline",
    element: "Grounding & Order",
    principle: "Controlled openings protect thermal comfort and focused execution.",
    x: 170,
    y: 280,
  },
  {
    id: "SE",
    direction: "South-East (Agneya)",
    deity: "Agni · Fire",
    element: "Transformation & Energy",
    principle: "Ideal thermal and metabolic zone for kitchens, hearths, and power systems.",
    x: 280,
    y: 280,
  },
];

export function MandalaHeroArt() {
  const [activeId, setActiveId] = useState<string>("CENTER");
  const activeZone =
    MANDALA_ZONES.find((z) => z.id === activeId) ?? MANDALA_ZONES[4];

  return (
    <div className="relative bg-stone border border-hairline p-5 sm:p-8">
      {/* Architectural corner drafting marks */}
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-muted mb-4">
        <span>Vastu Purush Mandala · 9-Pada Grid</span>
        <span>Interactive Diagram</span>
      </div>

      <div className="relative mx-auto max-w-[380px]">
        <svg
          viewBox="0 0 340 340"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Interactive 9-zone Vastu Purush Mandala architectural diagram"
        >
          {/* Outer cardinal crosshairs */}
          <line x1="170" y1="0" x2="170" y2="340" stroke="#DED8CE" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="170" x2="340" y2="170" stroke="#DED8CE" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="15" y1="15" x2="325" y2="325" stroke="#E4DDD3" strokeWidth="1" />
          <line x1="325" y1="15" x2="15" y2="325" stroke="#E4DDD3" strokeWidth="1" />

          {/* Cardinal labels */}
          <text x="170" y="13" textAnchor="middle" className="fill-[#756E65] text-[9px] font-mono">
            N · UTTARA
          </text>
          <text x="170" y="335" textAnchor="middle" className="fill-[#756E65] text-[9px] font-mono">
            S · DAKSHINA
          </text>
          <text x="331" y="173" textAnchor="end" className="fill-[#756E65] text-[9px] font-mono">
            E
          </text>
          <text x="9" y="173" textAnchor="start" className="fill-[#756E65] text-[9px] font-mono">
            W
          </text>

          {/* Outer mandala frame */}
          <rect
            x="24"
            y="24"
            width="292"
            height="292"
            fill="none"
            stroke="#141414"
            strokeWidth="1.2"
          />

          {/* 3x3 Interactive Pada Cells */}
          {MANDALA_ZONES.map((zone) => {
            const isActive = zone.id === activeId;
            const isCenter = zone.id === "CENTER";
            const cellX = zone.x - 36;
            const cellY = zone.y - 36;

            return (
              <g
                key={zone.id}
                onMouseEnter={() => setActiveId(zone.id)}
                onClick={() => setActiveId(zone.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${zone.direction}: ${zone.deity}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(zone.id);
                  }
                }}
              >
                <rect
                  x={cellX}
                  y={cellY}
                  width="72"
                  height="72"
                  fill={
                    isActive
                      ? "#C85A17"
                      : isCenter
                        ? "#FAF7F2"
                        : "#FFFFFF"
                  }
                  fillOpacity={isActive ? 0.14 : 0.9}
                  stroke={isActive ? "#C85A17" : "#1A1A1A"}
                  strokeWidth={isActive ? "1.6" : "0.9"}
                />
                {/* Inner architectural proportion circle for Brahmasthan */}
                {isCenter && (
                  <circle
                    cx={zone.x}
                    cy={zone.y}
                    r="24"
                    fill="none"
                    stroke="#A67C2E"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}
                <text
                  x={zone.x}
                  y={zone.y - 2}
                  textAnchor="middle"
                  className={`text-[11px] font-mono font-semibold ${
                    isActive ? "fill-[#C85A17]" : "fill-[#141414]"
                  }`}
                >
                  {zone.id === "CENTER" ? "BRAHMA" : zone.id}
                </text>
                <text
                  x={zone.x}
                  y={zone.y + 13}
                  textAnchor="middle"
                  className="text-[7.5px] font-sans uppercase tracking-wider fill-[#756E65]"
                >
                  {zone.deity.split("·")[0].trim()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Zone Caption Panel */}
      <div className="mt-5 pt-4 border-t border-ink flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-terracotta font-semibold">
            {activeZone.direction}
          </span>
          <span className="text-[11px] font-mono text-muted">
            {activeZone.deity}
          </span>
        </div>
        <p className="text-[13px] text-secondary leading-relaxed">
          {activeZone.principle}
        </p>
      </div>
    </div>
  );
}
