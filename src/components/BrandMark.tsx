export function BrandMark({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  const ink = inverted ? "#FAF7F2" : "#131822";
  const gold = "#B68D40";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Custom Vastu Purush Mandala + Compass Emblem */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="10"
          stroke={gold}
          strokeOpacity="0.5"
          strokeWidth="1.25"
        />
        {/* Outer Mandala Grid Frame */}
        <rect
          x="9.5"
          y="9.5"
          width="25"
          height="25"
          rx="2.5"
          stroke={ink}
          strokeWidth="1.5"
        />
        <line
          x1="17.8"
          y1="9.5"
          x2="17.8"
          y2="34.5"
          stroke={ink}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <line
          x1="26.2"
          y1="9.5"
          x2="26.2"
          y2="34.5"
          stroke={ink}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <line
          x1="9.5"
          y1="17.8"
          x2="34.5"
          y2="17.8"
          stroke={ink}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <line
          x1="9.5"
          y1="26.2"
          x2="34.5"
          y2="26.2"
          stroke={ink}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        {/* Brahmasthan Sacred Center */}
        <rect
          x="17.8"
          y="17.8"
          width="8.4"
          height="8.4"
          stroke={gold}
          strokeWidth="1.5"
          fill={gold}
          fillOpacity="0.18"
        />
        <circle cx="22" cy="22" r="1.8" fill={gold} />
        {/* North-East & Cardinal Compass Accents */}
        <circle cx="22" cy="6" r="1.4" fill={gold} />
        <circle cx="38" cy="22" r="1.4" fill={gold} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[24px] sm:text-[27px] font-semibold tracking-tight whitespace-nowrap ${
            inverted ? "text-ivory" : "text-obsidian"
          }`}
        >
          Vastu{" "}
          <span
            className={`italic font-normal ${
              inverted ? "text-gold-light" : "text-gold-dark"
            }`}
          >
            Vidya
          </span>
        </span>
        {!compact && (
          <span
            className={`text-[11px] sm:text-[12px] uppercase tracking-[0.12em] mt-1 font-medium whitespace-nowrap ${
              inverted ? "text-ivory/75" : "text-graphite"
            }`}
          >
            Ar. Rahul Khode • Est. 2004
          </span>
        )}
      </div>
    </div>
  );
}
