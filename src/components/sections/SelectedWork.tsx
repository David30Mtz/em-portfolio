import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import {
  projects,
  type Project,
  type Locale,
} from "@/content/projects";

import { Container } from "@/components/ui/Container";

const copy = {
  es: {
    introduction:
      "Ingeniería, diseño y creatividad aplicados a proyectos reales.",
    visit: "Visitar sitio",
    lab: "Explorar laboratorio",
    experiences: "Experiencias digitales",
    motion: "Animación mediante código",
  },
  en: {
    introduction:
      "Engineering, design and creativity applied to real projects.",
    visit: "Visit website",
    lab: "Explore creative lab",
    experiences: "Digital experiences",
    motion: "Motion through code",
  },
} as const;

type ProjectCardProps = {
  project: Project;
  locale: Locale;
};

function ProjectCard({
  project,
  locale,
}: ProjectCardProps) {
  const t = copy[locale];

  const isMotion =
    project.slug === "motion-engineered";

  const title =
    isMotion
      ? t.motion
      : project.slug === "digital-experiences"
        ? t.experiences
        : project.title;

  return (
    <article className="group flex min-w-0 flex-col">

      <div
        data-project-cover
        className="relative isolate aspect-video overflow-hidden border border-grid bg-carbon"
      >
        {isMotion ? (
          <div className="absolute inset-0 grid grid-cols-2">

            <div className="relative overflow-hidden">
              <Image
                src={project.cover}
                alt={project.coverAlt[locale]}
                fill
                sizes="(max-width: 767px) 45vw, 15vw"
                className="object-cover transition-transform duration-700 ease-cinematic motion-safe:group-hover:scale-105"
              />
            </div>

            <div className="relative overflow-hidden border-l border-grid">
              <Image
                src="/images/projects/project-blah.webp"
                alt={
                  locale === "es"
                    ? "Fotograma de Project Blah"
                    : "Frame from Project Blah"
                }
                fill
                sizes="(max-width: 767px) 45vw, 15vw"
                className="object-cover transition-transform duration-700 ease-cinematic motion-safe:group-hover:scale-105"
              />
            </div>

          </div>
        ) : (
          <Image
            src={project.cover}
            alt={project.coverAlt[locale]}
            fill
            sizes="(max-width: 767px) 90vw, 30vw"
            className="object-contain transition-transform duration-700 ease-cinematic motion-safe:group-hover:scale-[1.035]"
          />
        )}

        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.visit}: ${title}`}
            className="absolute right-0 top-0 flex size-11 items-center justify-center bg-acid text-carbon transition-colors hover:bg-ivory"
          >
            <ArrowUpRight
              aria-hidden="true"
              className="size-5"
              strokeWidth={1.5}
            />
          </a>
        )}

      </div>

      <div
        data-project-detail
        className="flex flex-1 flex-col border-b border-grid pb-6 pt-4 md:pt-5"
      >

        <div className="mb-3 flex items-start justify-between gap-3">
          <p className="text-xs leading-relaxed text-acid">
            {project.category[locale]}
          </p>

          <span className="shrink-0 text-xs text-neutral">
            {project.year}
          </span>
        </div>

        <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.045em] lg:text-3xl">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-neutral">
          {project.description[locale]}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="font-mono text-[10px] text-neutral"
            >
              {technology}
            </span>
          ))}
        </div>

        {isMotion && (
          <a
            href="#creative-lab"
            className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-medium text-acid transition-colors hover:text-ivory"
          >
            {t.lab}

            <ArrowUpRight
              aria-hidden="true"
              className="size-4"
            />
          </a>
        )}

        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-medium text-acid transition-colors hover:text-ivory"
          >
            {t.visit}

            <ArrowUpRight
              aria-hidden="true"
              className="size-4"
            />
          </a>
        )}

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
      className="scroll-mt-8 border-t border-grid py-12 md:py-16 lg:py-20"
    >
      <Container>

        <header className="mb-7 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">

          <h2
            id="selected-work-title"
            className="font-display text-[clamp(2.1rem,4.6vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.055em]"
          >
            <span className="inline-block overflow-hidden pb-[0.07em]">
              <span data-reveal-line className="block">
                {labels("headlineFirst")}
              </span>
            </span>

            {" "}

            <span className="inline-block overflow-hidden pb-[0.07em]">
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
            className="max-w-xs text-sm leading-relaxed text-neutral"
          >
            {t.introduction}
          </p>

        </header>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-5 lg:gap-7">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}