"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { PageHero } from "./PageHero";
import { InkButton, WhatsAppButton } from "./ModernButtons";

export function ProjectsView() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageHero
        eyebrow="Selected Works · Archive"
        title="Architectural & Vastu Projects"
        subtitle={`Residential, commercial, industrial, and master-planned spaces guided by ${SITE_CONFIG.founder.name} through classical Vastu Shastra and contemporary architectural discipline.`}
        breadcrumbName="Projects"
      >
        <WhatsAppButton
          label="Request Project Examples"
          message={`Hello ${SITE_CONFIG.founder.name}, I would like to discuss a Vastu consultation and view relevant project work.`}
        />
        <InkButton href="/appointment" variant="ghost-dark">
          Book Consultation
        </InkButton>
      </PageHero>

      <section className="bg-ivory py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter bar */}
          <nav
            aria-label="Project Categories"
            className="pb-8 border-b border-parchment flex flex-wrap items-center justify-center gap-2.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-semibold transition-colors border cursor-pointer ${
                    active
                      ? "bg-obsidian text-ivory border-obsidian"
                      : "bg-white text-graphite border-parchment hover:border-gold hover:text-obsidian"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </nav>

          {/* Portfolio Grid or Curated Empty State */}
          {filtered.length > 0 ? (
            <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group block rounded-3xl border border-parchment hover:border-gold/60 hover:shadow-md transition-all overflow-hidden bg-white"
                >
                  <div className="relative aspect-[4/3] w-full bg-vellum border-b border-parchment overflow-hidden">
                    <Image
                      src={project.coverImage}
                      alt={`${project.title} in ${project.location}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {project.category}
                    </span>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-obsidian group-hover:text-gold-dark transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs text-graphite">
                      {project.location}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl bg-white border border-parchment p-8 sm:p-14 text-center bg-archival-grid shadow-sm">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-obsidian text-gold-light flex items-center justify-center mb-6">
                <Compass className="w-7 h-7" aria-hidden="true" />
              </div>
              <span className="inline-flex items-center rounded-full bg-vellum border border-parchment px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                Portfolio Archive Updating
              </span>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
                Case Studies Being Curated
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-graphite">
                {selectedCategory === "All"
                  ? "We are currently compiling documented case studies, architectural plans, and Vastu spatial analyses from over 22 years of practice."
                  : `Case studies for ${selectedCategory} are currently being curated for publication.`}
              </p>
              <p className="mt-2 max-w-xl mx-auto text-xs text-muted">
                To review relevant residential, commercial, or industrial
                project examples during your consultation, connect directly on
                WhatsApp.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <WhatsAppButton
                  label={`WhatsApp ${SITE_CONFIG.contact.whatsappDisplay}`}
                  message={`Hello ${SITE_CONFIG.founder.name}, I would like to discuss a Vastu consultation and view relevant project work.`}
                />
                <InkButton href="/appointment" variant="outline">
                  Request Consultation
                </InkButton>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
