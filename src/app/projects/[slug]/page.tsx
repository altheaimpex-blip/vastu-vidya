import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppButton } from "@/components/ModernButtons";

export async function generateStaticParams() {
  if (PROJECTS.length === 0) {
    return [{ slug: "archive" }];
  }
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }
  return {
    title: `${project.title} — ${project.location}`,
    description: project.synopsis,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (PROJECTS.length === 0 && slug === "archive") {
    redirect("/projects");
  }
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="bg-ivory py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-obsidian hover:text-gold-dark"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>

        <header className="text-center pb-8 border-b border-parchment">
          <span className="inline-flex items-center rounded-full bg-white border border-parchment px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark mb-3">
            {project.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-obsidian">
            {project.title}
          </h1>
          <p className="mt-2 font-serif italic text-lg text-graphite">
            {project.location}
          </p>
        </header>

        {project.gallery.length > 0 && (
          <div className="py-10 border-b border-parchment grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.gallery.map((src, index) => (
              <div
                key={src}
                className="relative h-64 rounded-2xl border border-parchment overflow-hidden bg-white"
              >
                <Image
                  src={src}
                  alt={`${project.title} — architectural view ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              Architectural &amp; Vastu Synopsis
            </h2>
            <p className="text-base leading-[1.75] text-graphite">
              {project.synopsis}
            </p>
            <p className="text-base leading-[1.75] text-graphite">
              {project.vastuApproach}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-6 rounded-3xl bg-white border border-parchment p-6 shadow-sm">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-obsidian">
                {project.location}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                Year
              </p>
              <p className="mt-1 text-sm font-semibold text-obsidian">
                {project.year}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                Area
              </p>
              <p className="mt-1 text-sm font-semibold text-obsidian">
                {project.area}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                Status
              </p>
              <p className="mt-1 text-sm font-semibold text-obsidian">
                {project.status}
              </p>
            </div>
            <div className="col-span-2 pt-2">
              <WhatsAppButton
                label="Discuss a Similar Project"
                message={`Hello ${SITE_CONFIG.founder.name}, I would like to discuss a project similar to ${project.title}.`}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
