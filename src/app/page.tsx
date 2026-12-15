import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Quote,
} from "lucide-react";
import {
  PHILOSOPHY_INTRO,
  SERVICES,
  STATS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from "@/data/vastu-content";
import { BLOG_POSTS } from "@/data/blogs";
import { SITE_CONFIG } from "@/data/site";
import {
  InkButton,
  SectionEyebrow,
  WhatsAppButton,
} from "@/components/ModernButtons";
import { VastuMandalaExplorer } from "@/components/VastuMandalaExplorer";
import { VastuCompassExplorer } from "@/components/VastuCompassExplorer";
import { ScrollReveal } from "@/components/ScrollReveal";

const SERVICE_ICONS = [
  Sparkles,
  Compass,
  Building2,
  ShieldCheck,
  Briefcase,
  GraduationCap,
];

export default function HomePage() {
  const featuredBlogs = BLOG_POSTS.slice(0, 4);

  return (
    <>
      {/* 1. EDITORIAL HERO SECTION (Beyond Alphabets layout × Vastu Vidya content) */}
      <section className="relative bg-archival-grid bg-ivory border-b border-parchment overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gold/40 px-4 py-1.5 text-xs font-semibold text-obsidian shadow-sm">
                <Award className="w-4 h-4 text-gold-dark shrink-0" />
                <span>
                  Welcome to Vastu Vidya • Est. {SITE_CONFIG.founder.graduatedYear}{" "}
                  • {SITE_CONFIG.contact.city}
                </span>
              </div>

              <h1 className="font-sans tracking-tight text-obsidian">
                <span className="block text-xl sm:text-2xl font-semibold text-graphite mb-2">
                  Creating Better Spaces
                </span>
                <span className="block text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15]">
                  <span className="text-[#E86A1E]">Harmoniously,</span>{" "}
                  <span>Prosperously &amp; Positively.</span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-graphite leading-relaxed max-w-xl">
                Discover the timeless wisdom of Vastu Shastra with expert
                guidance from{" "}
                <strong className="text-obsidian font-semibold">
                  {SITE_CONFIG.founder.name}
                </strong>
                . With{" "}
                <strong className="text-obsidian">
                  {SITE_CONFIG.founder.experienceYears} years
                </strong>{" "}
                of architectural practice, we help create balanced homes,
                thriving businesses, and harmonious environments through{" "}
                <strong className="text-obsidian">
                  practical, personalized Vastu solutions
                </strong>
                .
              </p>

              {/* Modern Primary Action Cluster */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WhatsAppButton
                  label="Book Consultation on WhatsApp"
                  message={`Hello ${SITE_CONFIG.founder.name}, I visited Vastu Vidya and would like to book a customized Vastu consultation.`}
                />
                <InkButton href="/appointment" variant="primary">
                  Book Appointment
                </InkButton>
              </div>
              <div>
                <Link
                  href="/#services"
                  className="inline-flex items-center text-sm font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4 transition-colors"
                >
                  Explore All 6 Architectural &amp; Remedial Vastu Services →
                </Link>
              </div>

              {/* Micro Proof Points */}
              <div className="pt-4 border-t border-parchment grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div className="flex items-center gap-2 text-graphite">
                  <ShieldCheck className="w-4 h-4 text-[#128C7E] shrink-0" />
                  <span>B.Arch Since 2004</span>
                </div>
                <div className="flex items-center gap-2 text-graphite">
                  <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0" />
                  <span>Non-Invasive Remedies</span>
                </div>
                <div className="flex items-center gap-2 text-graphite col-span-2 sm:col-span-1">
                  <BookOpen className="w-4 h-4 text-[#128C7E] shrink-0" />
                  <span>5 Classical Pillars</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Composition + Floating Founder Credential Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-parchment shadow-[0_28px_70px_-24px_rgba(19,24,34,0.28)] bg-obsidian">
                <Image
                  src="/images/blog/introduction.webp"
                  alt="Golden Vastu Vidya architectural courtyard mandala illustration"
                  width={1200}
                  height={675}
                  priority
                  className="w-full h-[320px] sm:h-[390px] lg:h-[440px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />

                {/* Floating Founder Credential Overlay (using latest Rahul Khode photo) */}
                <Link
                  href="/about"
                  className="group absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 p-4 sm:p-5 shadow-xl flex items-center gap-4 hover:bg-white transition-colors"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-gold bg-white overflow-hidden shrink-0 shadow-sm p-1.5 flex items-center justify-center">
                    <Image
                      src="/images/vastuvidya-logo.png"
                      alt="Vastu Vidya Logo"
                      width={80}
                      height={80}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      Innovator &amp; Principal Vastu Architect
                    </div>
                    <div className="font-serif text-lg sm:text-xl font-semibold text-obsidian truncate">
                      {SITE_CONFIG.founder.name}
                    </div>
                    <div className="text-xs text-graphite flex flex-wrap items-center gap-x-2">
                      <span>
                        B.Arch ({SITE_CONFIG.founder.graduatedYear}) •{" "}
                        {SITE_CONFIG.founder.experienceYears} Yrs Experience
                      </span>
                      <span className="font-semibold text-obsidian group-hover:text-gold-dark underline underline-offset-2">
                        View Story →
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE VASTU MANDALA & 5 PILLARS BLUEPRINT EXPLORER */}
      <section className="py-16 sm:py-22 bg-vellum/45 border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <SectionEyebrow>Foundational Spatial Matrix</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              The 5 Pillars of Vastu Vidya
            </h2>
            <p className="text-graphite text-sm sm:text-base">
              Select any numbered marker on the Vastu Purush Mandala blueprint
              below to understand how classical elements, directional fields,
              cosmic timing, and subtle energy channels align your space.
            </p>
          </div>
          <VastuMandalaExplorer />
        </div>
      </section>

      {/* 2. CORE SERVICES BENTO GRID (6 Services from vastuvidya.maxsolz.in) */}
      <section id="services" className="py-16 sm:py-22 bg-ivory scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow>Our Services</SectionEyebrow>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-obsidian leading-tight">
                Comprehensive Vastu Solutions for Every Space
              </h2>
            </div>
            <InkButton href="/appointment" variant="outline">
              Schedule Customized Consultation
            </InkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const isFeatured = idx === 0;
              return (
                <article
                  key={service.slug}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 border ${
                    isFeatured
                      ? "bg-obsidian text-ivory border-gold/40 shadow-[0_22px_50px_-20px_rgba(19,24,34,0.45)]"
                      : "bg-white text-ink border-parchment hover:border-gold/55 hover:shadow-lg"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          isFeatured
                            ? "bg-gold/20 text-gold-light border border-gold/30"
                            : "bg-vellum text-obsidian border border-parchment"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          isFeatured
                            ? "bg-white/10 text-gold-light border border-white/15"
                            : "bg-ivory text-gold-dark border border-parchment"
                        }`}
                      >
                        Service {service.code}
                      </span>
                    </div>

                    <div
                      className={`relative aspect-[16/9] rounded-2xl overflow-hidden mb-5 border ${
                        isFeatured
                          ? "bg-white/95 border-white/15"
                          : "bg-ivory border-parchment"
                      }`}
                    >
                      <Image
                        src={service.imagePath}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-3"
                      />
                    </div>

                    <h3
                      className={`font-serif text-2xl font-semibold ${
                        isFeatured ? "text-ivory" : "text-obsidian"
                      }`}
                    >
                      {service.navTitle}
                    </h3>
                    <p
                      className={`text-xs italic mt-1.5 ${
                        isFeatured ? "text-gold-light" : "text-gold-dark"
                      }`}
                    >
                      &ldquo;{service.heroSubheadline}&rdquo;
                    </p>
                    <p
                      className={`text-sm leading-relaxed mt-3 ${
                        isFeatured ? "text-ivory/80" : "text-graphite"
                      }`}
                    >
                      {service.cardSummary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {service.listItems.slice(0, 3).map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className={`flex items-start gap-2 text-xs ${
                            isFeatured ? "text-ivory/85" : "text-graphite"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1EBE66] shrink-0 mt-0.5" />
                          <span>{item.label ?? item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-current/10 space-y-3">
                    <WhatsAppButton
                      variant={isFeatured ? "solid" : "outline"}
                      label="Consult on WhatsApp"
                      message={`Hello ${SITE_CONFIG.founder.name}, I would like to enquire about ${service.title}.`}
                      className="w-full"
                    />
                    <Link
                      href={`/${service.slug}`}
                      className={`block text-center text-xs font-semibold underline underline-offset-4 transition-colors ${
                        isFeatured
                          ? "text-gold-light hover:text-white"
                          : "text-obsidian hover:text-gold-dark"
                      }`}
                    >
                      View Full Service Details →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3B. INTERACTIVE 8-DIRECTION VASTU COMPASS */}
      <section className="py-16 sm:py-22 bg-vellum/45 border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal>
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow>8-Direction Spatial Compass</SectionEyebrow>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-obsidian">
                Explore the 8 Directions &amp; Energy Zones
              </h2>
              <p className="text-graphite text-sm sm:text-base">
                Select any direction on the Vastu compass below to see its
                governing element, spatial energy, and ideal room placement.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <VastuCompassExplorer />
          </ScrollReveal>
        </div>
      </section>
      <section className="bg-obsidian text-ivory border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l border-gold/35 pl-4 sm:pl-5 space-y-1"
              >
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-gold-light">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-ivory">
                  {stat.label}
                </div>
                <div className="text-xs text-ivory/65">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US TRUST STRIP (from vastuvidya.maxsolz.in) */}
      <section className="bg-vellum/65 border-b border-parchment py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Why Choose Us • Trusted Expertise for Balanced and Prosperous Living
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/90 border border-parchment px-5 py-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-obsidian">
                    {item.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-ivory px-2.5 py-0.5 text-[10px] font-semibold text-gold-dark border border-parchment">
                    {item.badge}
                  </span>
                </div>
                <p className="text-xs text-graphite leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUNDER SPOTLIGHT & SACRED PHILOSOPHY */}
      <section className="py-16 sm:py-22 bg-white border-y border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-parchment shadow-md bg-ivory">
                <Image
                  src={SITE_CONFIG.founder.photoPath}
                  alt={`${SITE_CONFIG.founder.name} — Innovator of Vastu Vidya`}
                  width={640}
                  height={853}
                  className="w-full aspect-[3/4] max-h-[480px] object-cover object-[center_15%]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-parchment shadow-sm bg-ivory">
                  <Image
                    src="/images/blog/elements.webp"
                    alt="Pancha Maha Tatva architectural mandala"
                    width={500}
                    height={360}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-parchment shadow-sm bg-ivory">
                  <Image
                    src="/images/blog/purification.webp"
                    alt="Sacred site purification and architectural planning"
                    width={500}
                    height={360}
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <SectionEyebrow>{PHILOSOPHY_INTRO.eyebrow}</SectionEyebrow>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-obsidian leading-tight">
                {PHILOSOPHY_INTRO.heading}
              </h2>

              <div className="space-y-4 text-graphite text-sm sm:text-base leading-relaxed">
                {PHILOSOPHY_INTRO.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-2xl bg-ivory p-4 border border-parchment">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {PHILOSOPHY_INTRO.quoteSanskrit}
                  </div>
                  <p className="text-sm font-medium text-obsidian mt-1 italic font-serif">
                    &ldquo;{PHILOSOPHY_INTRO.quoteTranslation}&rdquo;
                  </p>
                </div>
                <div className="rounded-2xl bg-ivory p-4 border border-parchment">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    Vastu Vidya Synthesis
                  </div>
                  <p className="text-xs text-graphite mt-1 leading-relaxed">
                    {PHILOSOPHY_INTRO.closingQuote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <InkButton href="/about" variant="primary">
                  Read {SITE_CONFIG.founder.shortName}&apos;s Full Story
                </InkButton>
                <WhatsAppButton
                  variant="outline"
                  label="Consult on WhatsApp"
                />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 7. PROJECTS ARCHIVE FEATURE + LATEST INSIGHTS / BLOG */}
      <section className="py-16 sm:py-22 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Projects Feature Row (mirroring Beyond Alphabets Forensic Feature Row) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl bg-white border border-parchment p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-parchment">
                <Image
                  src="/images/blog/vithishula.webp"
                  alt="Architectural site planning and Vastu neighborhood analysis"
                  width={900}
                  height={675}
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <SectionEyebrow>Architectural Portfolio</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                Residential, Commercial, Industrial &amp; Sacred Commissions
              </h2>
              <p className="text-graphite text-sm sm:text-base leading-relaxed">
                From strategic pre-purchase land selection and master-planned
                developments to temples, meditation centres, offices, and
                non-invasive remedial transformations—our project archive is
                currently being curated for online publication. Request relevant
                case studies directly during your consultation.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <InkButton href="/projects" variant="primary">
                  Visit Projects Archive
                </InkButton>
                <WhatsAppButton
                  variant="outline"
                  label="Request Project Examples"
                  message={`Hello ${SITE_CONFIG.founder.name}, I would like to discuss a Vastu consultation and view relevant project examples.`}
                />
              </div>
            </div>
          </div>

          {/* Latest Insights / Blog Grid */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <SectionEyebrow>Latest Insights</SectionEyebrow>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian mt-2">
                  Explore the Wisdom of Vastu Through Our Blogs
                </h2>
              </div>
              <InkButton href="/blog" variant="outline">
                View All {BLOG_POSTS.length} Articles
              </InkButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredBlogs.map((post) => (
                <article
                  key={post.slug}
                  className="rounded-3xl bg-white border border-parchment p-5 flex flex-col justify-between hover:border-gold/60 transition-all shadow-sm"
                >
                  <div>
                    <div className="rounded-2xl bg-ivory border border-parchment overflow-hidden mb-4">
                      <Image
                        src={post.imagePath}
                        alt={post.title}
                        width={400}
                        height={260}
                        className="h-44 w-full object-cover"
                      />
                    </div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {post.category} • {post.readingTime}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-obsidian mt-1">
                      {post.title}
                    </h3>
                    <p className="text-xs text-graphite mt-2 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-parchment">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4"
                    >
                      Read More →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="py-16 sm:py-22 bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow>Client Testimonials</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian mt-2">
                What Our Clients Say
              </h2>
            </div>
            <InkButton href="/appointment" variant="outline">
              Book Your Consultation
            </InkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-3xl bg-ivory border border-parchment p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <Quote
                    className="w-8 h-8 text-gold/60 mb-4"
                    aria-hidden="true"
                  />
                  <p className="text-ink text-sm sm:text-base leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-parchment flex items-center justify-between gap-3">
                  <div>
                    <div className="font-serif text-lg font-semibold text-obsidian">
                      {t.name}
                    </div>
                    <div className="text-xs text-graphite">
                      {t.rating} / 5 Rating
                    </div>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gold-dark border border-parchment">
                    {t.projectType}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONSULTATION GATEWAY */}
      <section className="py-16 sm:py-20 bg-vellum/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-obsidian border border-parchment shadow-sm">
            <Layers className="w-4 h-4 text-[#128C7E]" />
            <span>
              Residential • Commercial • Industrial • Land Selection •
              Collaborations
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian">
            Transform Your Space with Expert Vastu Guidance
          </h2>
          <p className="text-graphite text-base sm:text-lg max-w-2xl mx-auto">
            Take the first step toward a harmonious and prosperous future.
            Connect directly with {SITE_CONFIG.founder.name} on WhatsApp or
            schedule your customized consultation today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <WhatsAppButton
              label={`WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`}
            />
            <InkButton href="/appointment" variant="outline">
              Schedule Consultation Online
            </InkButton>
          </div>
        </div>
      </section>
    </>
  );
}
