import Image from "next/image";

export function BrandMark({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border ${
          inverted
            ? "bg-white border-gold/40 p-1"
            : "bg-white border-parchment p-1 shadow-2xs"
        }`}
      >
        <Image
          src="/images/vastuvidya-logo.png"
          alt="Vastu Vidya Logo"
          width={36}
          height={36}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-sans text-[20px] sm:text-[22px] font-bold tracking-[0.06em] uppercase whitespace-nowrap ${
            inverted ? "text-ivory" : "text-obsidian"
          }`}
        >
          VASTU<span className="text-[#E86A1E]">VIDYA</span>
        </span>
        {!compact && (
          <span
            className={`text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.12em] mt-1 font-medium whitespace-nowrap ${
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
