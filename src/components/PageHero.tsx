import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionEyebrow } from "./ModernButtons";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbName: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbName,
  children,
}: PageHeroProps) {
  return (
    <section className="relative bg-obsidian-grid text-ivory border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-ivory/65 mb-6"
        >
          <Link href="/" className="hover:text-gold-light transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gold/60" aria-hidden="true" />
          <span className="text-gold-light font-medium">{breadcrumbName}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <SectionEyebrow light>{eyebrow}</SectionEyebrow>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ivory leading-[1.08]">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-ivory/80 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
          {children && (
            <div className="pt-3 flex flex-wrap gap-3">{children}</div>
          )}
        </div>
      </div>
    </section>
  );
}
