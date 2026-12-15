import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { SITE_CONFIG } from "@/data/site";
import { InkButton, WhatsAppButton } from "@/components/ModernButtons";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [
        {
          url: post.imagePath,
          alt: post.title,
        },
      ],
    },
  };
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="bg-ivory py-24 text-center text-sm text-muted">
          Loading article...
        </div>
      }
    >
      <BlogArticleContent params={params} />
    </Suspense>
  );
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const postIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : undefined;
  if (!post) notFound();

  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost =
    postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

  return (
    <article className="bg-ivory py-14 sm:py-20">
      <ReadingProgressBar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-obsidian hover:text-gold-dark"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Insights</span>
          </Link>
          <span className="rounded-full bg-white border border-parchment px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
            {post.category}
          </span>
        </div>

        <header className="pb-8 border-b border-parchment space-y-4">
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-obsidian">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span>By {SITE_CONFIG.founder.name}</span>
            <span>&middot;</span>
            <span>{post.publishedAt}</span>
            <span>&middot;</span>
            <span>{post.readingTime}</span>
          </div>
          <p className="text-base leading-relaxed text-graphite pt-1">
            {post.excerpt}
          </p>
        </header>

        <div className="relative my-8 rounded-3xl border border-parchment bg-white overflow-hidden aspect-[16/9] shadow-sm">
          <Image
            src={post.imagePath}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-8 pt-2">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian pt-4 pb-2 border-b border-parchment">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs?.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base leading-[1.85] text-graphite"
                >
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 pl-5 border-l-4 border-gold bg-white rounded-r-2xl py-4 pr-5 border border-parchment">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-[15px] leading-[1.7] text-graphite"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-obsidian text-ivory p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
              Apply These Principles
            </p>
            <h2 className="font-serif text-2xl font-semibold">
              Need Space-Specific Vastu Guidance?
            </h2>
            <p className="text-sm text-ivory/80">
              Consult {SITE_CONFIG.founder.name} for customized architectural
              evaluation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <WhatsAppButton label="Consult on WhatsApp" />
            <InkButton href="/appointment" variant="ghost-dark">
              Book Visit
            </InkButton>
          </div>
        </div>

        <nav
          aria-label="Article Pagination"
          className="mt-12 pt-8 border-t border-parchment grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group rounded-2xl bg-white border border-parchment hover:border-gold/60 p-5 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Article</span>
              </span>
              <p className="mt-2 font-serif text-lg font-semibold text-obsidian group-hover:text-gold-dark transition-colors">
                {prevPost.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextPost && (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group rounded-2xl bg-white border border-parchment hover:border-gold/60 p-5 transition-colors text-left sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                <span>Next Article</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <p className="mt-2 font-serif text-lg font-semibold text-obsidian group-hover:text-gold-dark transition-colors">
                {nextPost.title}
              </p>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
