import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import type { ReactNode } from "react";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "solid" | "glass" | "outline" | "compact";
  className?: string;
  showPulse?: boolean;
}

export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.509 2 2.028 6.48 2.028 12.003c0 1.768.46 3.495 1.335 5.016L2 22l5.107-1.339a9.954 9.954 0 0 0 4.922 1.293h.004c5.52 0 10.001-4.48 10.004-10.002C22.037 6.48 17.554 2 12.031 2Zm5.822 14.234c-.246.693-1.431 1.324-1.972 1.394-.495.064-1.123.091-1.815-.129-.42-.134-.96-.312-1.646-.608-2.893-1.249-4.782-4.16-4.926-4.353-.145-.193-1.176-1.564-1.176-2.984s.744-2.118 1.008-2.406c.265-.288.577-.36.77-.36.192 0 .385.002.553.01.178.009.416-.068.65.495.245.588.832 2.031.904 2.176.073.144.12.313.024.505-.096.193-.145.313-.29.482-.144.168-.303.376-.433.505-.144.144-.295.301-.126.591.168.289.749 1.236 1.608 2.002 1.104.985 2.035 1.29 2.324 1.434.289.144.457.12.625-.072.169-.193.722-.843.915-1.132.193-.289.385-.241.65-.145.265.097 1.685.795 1.974.939.289.145.481.217.553.337.072.12.072.694-.174 1.387Z" />
    </svg>
  );
}

export function WhatsAppButton({
  message = "Hello Architect Rahul Khode, I visited Vastu Vidya and would like to book a customized Vastu consultation.",
  label = "Consult on WhatsApp",
  variant = "solid",
  className = "",
  showPulse = true,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variantStyles = {
    solid:
      "bg-[#128C7E] hover:bg-[#0F766A] text-white shadow-[0_10px_28px_-8px_rgba(18,140,126,0.55)] border border-white/15",
    glass:
      "bg-white/10 hover:bg-[#128C7E] text-white backdrop-blur-md border border-white/25 hover:border-transparent",
    outline:
      "bg-white hover:bg-[#128C7E] text-[#0E6D62] hover:text-white border border-[#128C7E]/35 shadow-sm",
    compact:
      "bg-[#128C7E] hover:bg-[#0F766A] text-white text-xs py-2 px-3.5 shadow-sm",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-sheen group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-300 active:scale-[0.98] ${
        variant === "compact" ? "" : "px-6 py-3.5 text-sm"
      } ${variantStyles[variant]} ${className}`}
    >
      <span className="relative flex items-center justify-center">
        {showPulse && variant !== "compact" && (
          <span className="wa-pulse-ring absolute inset-0 rounded-full bg-[#25D366]/60" />
        )}
        <WhatsAppIcon className={variant === "compact" ? "w-4 h-4" : "w-5 h-5"} />
      </span>
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4 opacity-80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

interface InkButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "gold" | "outline" | "ghost-dark";
  className?: string;
  external?: boolean;
}

export function InkButton({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: InkButtonProps) {
  const styles = {
    primary:
      "bg-obsidian text-ivory hover:bg-[#1E2636] border border-gold/30 shadow-[0_12px_30px_-10px_rgba(19,24,34,0.45)]",
    gold:
      "bg-gradient-to-r from-[#B68D40] via-[#C79F4F] to-[#A77E33] text-obsidian hover:brightness-105 border border-[#E6CA8C]/60 shadow-[0_12px_28px_-8px_rgba(182,141,64,0.5)]",
    outline:
      "bg-transparent hover:bg-obsidian text-obsidian hover:text-ivory border border-obsidian/25",
    "ghost-dark":
      "bg-white/10 hover:bg-white/18 text-ivory backdrop-blur-md border border-white/20",
  };

  const baseClass = `btn-sheen group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <span>{children}</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  return (
    <Link href={href} className={baseClass}>
      <span>{children}</span>
      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function SectionEyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${
        light ? "text-gold-light" : "text-gold-dark"
      }`}
    >
      <span
        className={`h-[1px] w-7 ${light ? "bg-gold-light" : "bg-gold-dark"}`}
      />
      <span>{children}</span>
    </div>
  );
}
