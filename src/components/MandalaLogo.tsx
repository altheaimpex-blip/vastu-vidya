import React from "react";

interface MandalaLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

export function MandalaLogo({
  variant = "dark",
  showSubtitle = false,
  className = "",
}: MandalaLogoProps) {
  const primary = variant === "dark" ? "#0B2545" : "#FFFFFF";
  const sub = variant === "dark" ? "#64748B" : "#CBD5E1";
  const accent = "#C59B27";
  const secondaryStroke = variant === "dark" ? "#134074" : "#93C5FD";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural Vastu Mandala square */}
        <rect
          x="10"
          y="10"
          width="44"
          height="44"
          rx="6"
          stroke={primary}
          strokeWidth="2.4"
        />
        {/* Inner 3x3 directional axis lines */}
        <path
          d="M25 10V54M39 10V54M10 25H54M10 39H54"
          stroke={secondaryStroke}
          strokeWidth="1.3"
          strokeOpacity="0.65"
        />
        {/* Brahmasthan center sanctum */}
        <rect
          x="25"
          y="25"
          width="14"
          height="14"
          rx="2"
          stroke={accent}
          strokeWidth="2"
          fill={accent}
          fillOpacity="0.16"
        />
        <circle cx="32" cy="32" r="2.6" fill={accent} />
        {/* Cardinal compass ticks */}
        <circle cx="32" cy="5.5" r="2" fill={accent} />
        <circle cx="58.5" cy="32" r="2" fill={primary} />
        <circle cx="32" cy="58.5" r="2" fill={accent} />
        <circle cx="5.5" cy="32" r="2" fill={primary} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className="text-[15px] sm:text-[16px] font-bold tracking-[0.14em] uppercase"
          style={{ color: primary }}
        >
          Vastu Vidya
        </span>
        {showSubtitle && (
          <span
            className="mt-1 text-[10px] font-medium tracking-[0.12em] uppercase"
            style={{ color: sub }}
          >
            Ar. Rahul Khode · Est. 2004
          </span>
        )}
      </span>
    </span>
  );
}
