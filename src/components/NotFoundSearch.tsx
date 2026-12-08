"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { SERVICES } from "@/data/vastu-content";
import { BLOG_POSTS } from "@/data/blogs";

export function NotFoundSearch() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const serviceMatches = SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.cardSummary.toLowerCase().includes(q)
    ).map((s) => ({
      type: "Service",
      title: s.navTitle,
      href: `/${s.slug}`,
      summary: s.heroSubheadline,
    }));

    const blogMatches = BLOG_POSTS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    ).map((b) => ({
      type: "Article",
      title: b.title,
      href: `/blog/${b.slug}`,
      summary: b.excerpt,
    }));

    return [...serviceMatches, ...blogMatches];
  }, [query]);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search
          className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          aria-label="Search Vastu Vidya services and articles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services or Vastu articles (e.g. Land Selection, Directions, Yogsutra)..."
          className="w-full min-h-[50px] pl-11 pr-4 rounded-full border border-parchment bg-white text-sm text-ink focus:border-gold focus:outline-none shadow-xs"
        />
      </div>

      {query.trim() && (
        <div className="rounded-2xl border border-parchment bg-white divide-y divide-parchment text-left overflow-hidden shadow-sm">
          {results.length > 0 ? (
            results.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-4 p-4 hover:bg-ivory transition-colors"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                    {item.type}
                  </span>
                  <p className="text-sm font-semibold text-obsidian">
                    {item.title}
                  </p>
                  <p className="text-xs text-graphite line-clamp-1">
                    {item.summary}
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-muted shrink-0"
                  aria-hidden="true"
                />
              </Link>
            ))
          ) : (
            <p className="p-4 text-xs text-muted">
              No matching services or articles found for &ldquo;{query}&rdquo;.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
