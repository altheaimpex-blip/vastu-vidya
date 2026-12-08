import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/ModernButtons";

export const metadata: Metadata = {
  title: "Insights & Blog",
  description:
    "Architectural Vastu insights, foundational essays on Panch Maha Tatva, Vastu Purush Mandala, directions, land purification, and remedies by Architect Rahul Khode.",
};

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Vastu Shastra Knowledge Archive"
        title="Insights & Vastu Essays"
        subtitle="Explore foundational essays on cosmic geometry, energy channels, the five great elements, auspicious entries, and site diagnostics by Architect Rahul Khode."
        breadcrumbName="Insights & Blog"
      >
        <WhatsAppButton label="Ask a Vastu Question" />
      </PageHero>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-3xl border border-parchment hover:border-gold/60 hover:shadow-md transition-all bg-white flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-vellum border-b border-parchment overflow-hidden">
                    <Image
                      src={post.imagePath}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
                      <span className="text-gold-dark">{post.category}</span>
                      <span className="text-muted font-normal">
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-obsidian group-hover:text-gold-dark transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-graphite">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-parchment/70 flex items-center justify-between text-xs font-semibold text-obsidian group-hover:text-gold-dark">
                  <span>Read Article</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
