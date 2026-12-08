import { NotFoundSearch } from "@/components/NotFoundSearch";
import { InkButton } from "@/components/ModernButtons";

export default function NotFoundPage() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-3 pb-8 border-b border-parchment">
          <span className="inline-flex items-center rounded-full bg-white border border-parchment px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
            Error 404 · Page Not Found
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-obsidian">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-graphite max-w-lg mx-auto leading-relaxed">
            The page you requested may have moved or does not exist. Search our
            Vastu services and articles below, or return to the homepage.
          </p>
        </div>

        <NotFoundSearch />

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <InkButton href="/" variant="primary">
            Return Home
          </InkButton>
          <InkButton href="/#services" variant="outline">
            Explore Services
          </InkButton>
          <InkButton href="/appointment" variant="gold">
            Book Appointment
          </InkButton>
        </div>
      </div>
    </section>
  );
}
