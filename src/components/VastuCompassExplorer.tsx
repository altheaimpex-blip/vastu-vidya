"use client";

import { useState } from "react";
import { Compass } from "lucide-react";

interface DirectionZone {
  code: string;
  name: string;
  sanskrit: string;
  element: string;
  angle: number;
  idealFor: string;
  insight: string;
}

const DIRECTIONS: DirectionZone[] = [
  {
    code: "N",
    name: "North",
    sanskrit: "Uttara · Kubera",
    element: "Water (Jal)",
    angle: 0,
    idealFor: "Living Room, Treasury, Study, Open Lawn",
    insight:
      "Associated with flow, opportunities, and financial clarity. Keeping the North open, bright, and clutter-free supports steady prosperity.",
  },
  {
    code: "NE",
    name: "North-East",
    sanskrit: "Ishanya · Shiva",
    element: "Water + Space",
    angle: 45,
    idealFor: "Pooja Room, Meditation, Main Entrance, Water Feature",
    insight:
      "The most sacred confluence of Surya and Chandra energies. Ideal for quiet contemplation, clean water storage, and unobstructed natural light.",
  },
  {
    code: "E",
    name: "East",
    sanskrit: "Purva · Indra / Surya",
    element: "Air + Fire",
    angle: 90,
    idealFor: "Main Entrance, Verandah, Morning Study, Windows",
    insight:
      "Receives the energizing morning sun. Welcoming openings and balanced East elevations nurture vitality, health, and social harmony.",
  },
  {
    code: "SE",
    name: "South-East",
    sanskrit: "Agneya · Agni",
    element: "Fire (Agni)",
    angle: 135,
    idealFor: "Kitchen, Electrical Panel, Pantry, Hearth",
    insight:
      "The natural seat of transformation and metabolic energy. Placing heat-generating utilities here aligns cooking and power with Agni.",
  },
  {
    code: "S",
    name: "South",
    sanskrit: "Dakshina · Yama",
    element: "Earth (Prithvi)",
    angle: 180,
    idealFor: "Bedrooms, Heavy Storage, Solid Walls",
    insight:
      "Represents discipline, structure, and groundedness. Slightly heavier massing and fewer large openings help retain stability.",
  },
  {
    code: "SW",
    name: "South-West",
    sanskrit: "Nairutya · Pitru",
    element: "Earth (Prithvi)",
    angle: 225,
    idealFor: "Master Bedroom, Leadership Cabin, Heavy Wardrobes",
    insight:
      "The anchor of stability, roots, and long-term strength. Keeping the South-West elevated and grounded supports leadership and family security.",
  },
  {
    code: "W",
    name: "West",
    sanskrit: "Paschima · Varuna",
    element: "Space + Water",
    angle: 270,
    idealFor: "Dining Area, Children’s Room, Overhead Tank",
    insight:
      "Governs gains, reflection, and evening balance. Works harmoniously for dining spaces, study rooms, and structured storage.",
  },
  {
    code: "NW",
    name: "North-West",
    sanskrit: "Vayavya · Vayu",
    element: "Air (Vayu)",
    angle: 315,
    idealFor: "Guest Room, Movement, Finished Goods, Garage",
    insight:
      "Represents movement, communication, and adaptability. Ideal for guest quarters, circulation, and dynamic business activity.",
  },
];

export function VastuCompassExplorer() {
  const [activeCode, setActiveCode] = useState("NE");
  const active =
    DIRECTIONS.find((d) => d.code === activeCode) || DIRECTIONS[1];

  return (
    <div className="rounded-3xl bg-white border border-parchment shadow-[0_20px_60px_-24px_rgba(19,24,34,0.14)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive Compass Wheel */}
        <div className="lg:col-span-6 bg-archival-grid bg-ivory p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-parchment">
          <div className="relative w-full max-w-[360px]">
            <svg
              viewBox="0 0 360 360"
              className="w-full h-auto select-none overflow-visible"
              role="img"
              aria-label="Interactive 8-Direction Vastu Compass"
            >
              {/* Outer Rings */}
              <circle
                cx="180"
                cy="180"
                r="164"
                fill="#FFFFFF"
                fillOpacity="0.85"
                stroke="#E8DFCE"
                strokeWidth="2"
              />
              <circle
                cx="180"
                cy="180"
                r="134"
                fill="none"
                stroke="#B68D40"
                strokeOpacity="0.35"
                strokeDasharray="4 5"
              />

              {/* Rotating Needle */}
              <g
                style={{
                  transformOrigin: "180px 180px",
                  transform: `rotate(${active.angle}deg)`,
                  transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <polygon
                  points="180,58 188,180 172,180"
                  fill="#B68D40"
                  fillOpacity="0.9"
                />
                <polygon
                  points="180,302 188,180 172,180"
                  fill="#131822"
                  fillOpacity="0.2"
                />
              </g>

              {/* Center Brahmasthan Hub */}
              <circle
                cx="180"
                cy="180"
                r="34"
                fill="#131822"
                stroke="#B68D40"
                strokeWidth="2.5"
              />
              <text
                x="180"
                y="177"
                textAnchor="middle"
                fill="#D4B16A"
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="1"
              >
                BRAHMA
              </text>
              <text
                x="180"
                y="189"
                textAnchor="middle"
                fill="#FAF7F2"
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="1"
              >
                STHAN
              </text>

              {/* 8 Interactive Direction Nodes */}
              {DIRECTIONS.map((dir) => {
                const rad = ((dir.angle - 90) * Math.PI) / 180;
                const x = 180 + 134 * Math.cos(rad);
                const y = 180 + 134 * Math.sin(rad);
                const selected = dir.code === active.code;
                return (
                  <g
                    key={dir.code}
                    onClick={() => setActiveCode(dir.code)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveCode(dir.code);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${dir.name} (${dir.code})`}
                    aria-pressed={selected}
                    className="cursor-pointer focus:outline-none"
                  >
                    {selected && (
                      <circle
                        cx={x}
                        cy={y}
                        r="26"
                        fill="#B68D40"
                        fillOpacity="0.22"
                      />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r="20"
                      fill={selected ? "#131822" : "#FFFFFF"}
                      stroke={selected ? "#B68D40" : "#131822"}
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill={selected ? "#FAF7F2" : "#131822"}
                    >
                      {dir.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Direction Details Panel */}
        <div
          key={active.code}
          className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white animate-pillar-reveal"
        >
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-vellum px-3.5 py-1.5 text-xs font-semibold text-gold-dark border border-parchment">
              <Compass className="w-3.5 h-3.5" />
              <span>
                {active.code} · {active.sanskrit}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-3xl font-semibold text-obsidian">
                {active.name} Zone
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark mt-1">
                Governing Element: {active.element}
              </p>
            </div>

            <p className="text-graphite text-sm sm:text-base leading-relaxed">
              {active.insight}
            </p>

            <div className="rounded-2xl bg-ivory border border-parchment p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark mb-1">
                Ideal Spatial Placement
              </div>
              <p className="text-sm font-medium text-obsidian">
                {active.idealFor}
              </p>
            </div>
          </div>

          <p className="mt-6 pt-4 border-t border-parchment text-xs text-muted">
            Tap any of the 8 directions on the compass wheel to rotate the
            indicator and inspect its Vastu alignment.
          </p>
        </div>
      </div>
    </div>
  );
}
