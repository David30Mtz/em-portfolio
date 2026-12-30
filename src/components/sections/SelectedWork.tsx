import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import {
  projects,
  type Project,
  type Locale,
} from "@/content/projects";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";

const copy = {
  es: {
    label: "Proyectos seleccionados",
    introduction:
      "Una selección de proyectos donde la ingeniería, el diseño y la creatividad se convierten en soluciones reales.",
    visit: "Visitar sitio",
    selection: "Selección / 2026",
    closing: "Proyectos reales. Ejecución real.",
  },
  en: {
    label: "Selected work",
    introduction:
      "A selection of projects where engineering, design and creativity become real solutions.",
    visit: "Visit website",
    selection: "Selection / 2026",
    closing: "Real projects. Real execution.",
  },
} as const;

const spanishTitles: Record<string, string> = {
  "digital-experiences": "Experiencias digitales",
  "motion-engineered": "Animación mediante código",
};

type ProjectCardProps = {
  project: Project;
  locale: Locale;
};

function ProjectCard({
  project,
  locale,
}: ProjectCardProps) {
  const featured = project.featured;
  const isMotion = project.slug === "motion-engineered";

  const title =
    locale === "es"
      ? spanishTitles[project.slug] ?? project.title
      : project.title;

  return (
    <article
      className={cn(
        "group min-w-0",
        featured
          ? "col-span-full"
          : "col-span-full md:col-span-1"
      )}
    >
      {/* Project metadata */}
      <div className="type-meta mb-4 flex items-center justify-between gap-4 text-neutral">
        <span className="flex items-center gap-3">
          <span className="text-acid">
            {project.index}
          </span>

          <span className="h-px w-5 bg-grid" />

          {project.category[locale]}
        </span>

        <span>{project.year}</span>
      </div>

      {/* Project cover */}
      <div
        data-project-cover
        className={cn(
          "relative isolate overflow-hidden border border-grid bg-surface",
          featured
            ? "aspect-[16/10] md:aspect-[16/8]"
            : "aspect-[4/3]"
        )}
      >
        {isMotion ? (
          <div className="absolute inset-0 grid grid-cols-2 overflow-hidden">
            <div className="relative overflow-hidden">
              <Image
                src="/images/projects/project-time.webp"
                alt={project.coverAlt[locale]}
                fill
                sizes="(max-width: 767px) 45vw, 25vw"
                className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            </div>

            <div className="relative overflow-hidden border-l border-grid">
              <Image
                src="/images/projects/vinyl-commercial.webp"
                alt={
                  locale === "es"
                    ? "Fotograma de animación automotriz"
                    : "Automotive motion design frame"
                }
                fill
                sizes="(max-width: 767px) 45vw, 25vw"
                className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            </div>
          </div>
        ) : (
          <Image
            src={project.cover}
            alt={project.coverAlt[locale]}
            fill
            sizes={
              featured
                ? "(max-width: 1600px) 100vw, 1600px"
                : "(max-width: 767px) 100vw, 55vw"
            }
            className="object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"
          />
        )}

        {/* Editorial corner */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 z-10 bg-carbon px-4 py-3 font-mono text-[10px] tracking-widest text-ivory"
        >
          FIG. {project.index}
        </div>

        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy[locale].visit}: ${title}`}
            className="absolute right-0 top-0 z-10 flex size-14 items-center justify-center bg-acid text-carbon transition-colors hover:bg-ivory md:size-16"
          >
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-7"
            />
          </a>
        )}
      </div>

      {/* Project information */}
      <div
        data-project-detail
        className={cn(
          "border-b border-grid pb-8 pt-6",
          featured &&
            "md:grid md:grid-cols-[1fr_0.8fr] md:gap-12"
        )}
      >
        <div>
          <h3
            className={cn(
              "font-display font-semibold leading-none tracking-[-0.055em]",
              featured
                ? "text-4xl md:text-6xl"
                : "text-3xl lg:text-5xl"
            )}
          >
            {title}
            <span className="text-acid">.</span>
          </h3>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="border border-grid px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className={cn("mt-5", featured && "md:mt-0")}>
          <p className="max-w-xl text-sm leading-relaxed text-neutral md:text-base">
            {project.description[locale]}
          </p>

          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-acid transition-colors hover:text-ivory"
            >
              {copy[locale].visit}

              <ArrowUpRight
                aria-hidden="true"
                className="size-4"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

type SelectedWorkProps = {
  locale: Locale;
};

export async function SelectedWork({
  locale,
}: SelectedWorkProps) {
  const t = copy[locale];

  const labels = await getTranslations({
    locale,
    namespace: "Work",
  });

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-title"
      className="scroll-mt-8 border-t border-grid py-20 md:py-28 lg:py-32"
    >
      <Container>
        <SectionLabel index="01" label={t.label} />

        {/* Section heading */}
        <div className="mb-12 mt-10 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <h2
            id="selected-work-title"
            className="type-section"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-reveal-line className="block">
                {labels("headlineFirst")}
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.1em]">
              <span
                data-reveal-line
                className="block text-acid"
              >
                {labels("headlineSecond")}
              </span>
            </span>
          </h2>

          <p
            data-reveal
            className="max-w-sm text-base leading-relaxed text-neutral md:pb-2"
          >
            {t.introduction}
          </p>
        </div>

        {/* Project composition */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-[1.1fr_0.9fr] lg:gap-x-8 lg:gap-y-16">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
            />
          ))}
        </div>

        {/* Editorial closing */}
        <div className="type-meta mt-10 flex flex-wrap items-center justify-between gap-4 text-neutral">
          <span>{t.closing}</span>

          <span className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-1.5 bg-acid"
            />

            {t.selection}
          </span>
        </div>
      </Container>
    </section>
  );
}