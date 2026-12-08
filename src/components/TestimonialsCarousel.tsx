"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/vastu-content";

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const isFull = i < fullStars;
        const isHalf = i === fullStars && hasHalf;

        return (
          <span key={i} className="relative inline-block w-4 h-4">
            <Star
              className="w-4 h-4 text-hairline fill-hairline"
              aria-hidden="true"
            />
            {(isFull || isHalf) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: isHalf ? "50%" : "100%" }}
              >
                <Star
                  className="w-4 h-4 text-gold fill-gold"
                  aria-hidden="true"
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function TestimonialsCarousel() {
  const [slide, setSlide] = useState<0 | 1>(0);
  const visibleItems =
    slide === 0 ? TESTIMONIALS.slice(0, 2) : TESTIMONIALS.slice(2, 4);

  return (
    <section className="bg-slate-surface py-16 sm:py-24 border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-alt border border-hairline px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-royal mb-3">
              Client Experiences
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              What Our Clients Say
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => setSlide(slide === 0 ? 1 : 0)}
              className="w-11 h-11 rounded-lg border border-hairline bg-canvas hover:bg-navy hover:text-white hover:border-navy transition-colors flex items-center justify-center shadow-2xs"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => setSlide(slide === 0 ? 1 : 0)}
              className="w-11 h-11 rounded-lg border border-hairline bg-canvas hover:bg-navy hover:text-white hover:border-navy transition-colors flex items-center justify-center shadow-2xs"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleItems.map((item) => (
            <blockquote
              key={item.name}
              className="bg-canvas rounded-2xl border border-hairline shadow-xs p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <RatingStars rating={item.rating} />
                  <Quote
                    className="w-6 h-6 text-slate-alt fill-slate-alt"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[16px] sm:text-[17px] leading-[1.7] text-primary">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                <cite className="not-italic text-[14px] font-bold text-navy">
                  {item.name}
                </cite>
                <span className="rounded-full bg-slate-surface border border-hairline px-3 py-1 text-[11px] font-semibold text-royal">
                  {item.projectType}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show testimonials group ${idx + 1}`}
              onClick={() => setSlide(idx as 0 | 1)}
              className="w-11 h-11 flex items-center justify-center"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  slide === idx ? "w-8 bg-royal" : "w-2.5 bg-strong/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
