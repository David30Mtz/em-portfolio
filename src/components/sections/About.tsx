import { ArrowDownRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const copy = {
  es: {
    label: "Detrás del trabajo",
    statement: "No todo comienza frente a una pantalla.",
    paragraphs: [
      "Soy Edgar Martínez, desarrollador full-stack y estudiante de ingeniería en León, México. Me interesa construir soluciones digitales que tengan sentido tanto desde la tecnología como desde el negocio.",
      "Crecí trabajando en una panadería familiar, donde aprendí que detrás de cada negocio existen procesos, decisiones y personas. Esa experiencia influye directamente en mi manera de entender y desarrollar software.",
      "Hoy combino esa perspectiva con la ingeniería y la exploración creativa, desarrollando desde sistemas de gestión empresarial hasta experiencias interactivas y animación programática.",
    ],
    location: "León, Guanajuato, México",
    education: "Ingeniería en curso",
    closing: "Siempre aprendiendo. Siempre construyendo.",
  },
  en: {
    label: "Behind the work",
    statement: "Not everything begins in front of a screen.",
    paragraphs: [
      "I'm Edgar Martínez, a full-stack developer and engineering student based in León, Mexico. I'm interested in building digital solutions that make sense from both a technical and a business perspective.",
      "I grew up working in a family bakery, where I learned that every business is built around processes, decisions and people. That experience directly influences the way I understand and develop software.",
      "Today, I combine that perspective with engineering and creative exploration, building everything from business management systems to interactive experiences and programmatic animation.",
    ],
    location: "León, Guanajuato, Mexico",
    education: "Engineering degree in progress",
    closing: "Always learning. Always building.",
  },
} as const;

const perspectives = [
  {
    index: "01",
    title: "business",
    description: {
      es: "Entender antes de construir.",
      en: "Understand before building.",
    },
  },
  {
    index: "02",
    title: "engineering",
    description: {
      es: "Construir con criterio.",
      en: "Build with purpose.",
    },
  },
  {
    index: "03",
    title: "creativity",
    description: {
      es: "Explorar más allá de lo evidente.",
      en: "Explore beyond the obvious.",
    },
  },
] as const;

type AboutProps = {
  locale: Locale;
};

export async function About({ locale }: AboutProps) {
  const t = copy[locale];

  const labels = await getTranslations({
    locale,
    namespace: "About",
  });

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-carbon py-20 text-ivory md:py-24 lg:py-28"
    >
      <Container>
        <SectionLabel index="03" label={t.label} />

        {/* Main editorial headline */}
        <div className="relative mt-12 md:mt-16">
          <h2
            id="about-title"
            className="font-display text-[clamp(2.5rem,8vw,9rem)] font-bold leading-[0.95] tracking-[-0.075em] lg:pr-24"
          >
            <span className="block overflow-hidden pb-[0.1em] pt-[0.05em]">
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

          <ArrowDownRight
            aria-hidden="true"
            data-reveal
            strokeWidth={0.8}
            className="absolute bottom-0 right-0 hidden size-24 text-acid lg:block"
          />
        </div>

        {/* Personal narrative */}
        <div className="acid-grid mt-12 gap-y-10 border-t border-grid pt-10 md:mt-16">
          <div
            data-reveal
            className="col-span-full lg:col-span-5"
          >
            <span className="type-meta text-neutral">
              {labels("perspective")}
            </span>

            <h3 className="mt-5 max-w-md font-display text-3xl font-semibold leading-tight tracking-[-0.045em] md:text-4xl lg:text-5xl">
              {t.statement}
            </h3>

            <div className="mt-8 space-y-3">
              <div className="type-meta flex items-center gap-3 text-neutral">
                <span
                  aria-hidden="true"
                  className="size-1.5 bg-acid"
                />

                {t.location}
              </div>

              <div className="type-meta flex items-center gap-3 text-neutral">
                <span
                  aria-hidden="true"
                  className="size-1.5 bg-acid"
                />

                {t.education}
              </div>
            </div>
          </div>

          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <div className="space-y-6">
              {t.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  data-reveal
                  className={
                    index === 0
                      ? "text-lg leading-relaxed text-ivory md:text-xl"
                      : "text-base leading-relaxed text-neutral md:text-lg"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Three perspectives */}
        <div className="mt-14 grid grid-cols-1 border-t border-grid md:mt-20 md:grid-cols-3">
          {perspectives.map((perspective, index) => (
            <article
              key={perspective.index}
              data-reveal
              className={[
                "group border-b border-grid py-7",
                "transition-colors duration-200",
                index > 0
                  ? "md:border-l md:pl-8"
                  : "",
                index < perspectives.length - 1
                  ? "md:pr-8"
                  : "",
              ].join(" ")}
            >
              <span className="type-meta text-acid">
                / {perspective.index}
              </span>

              <h3 className="mt-5 font-display text-3xl font-semibold tracking-[-0.05em] transition-colors group-hover:text-acid lg:text-4xl">
                {labels(perspective.title)}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-neutral">
                {perspective.description[locale]}
              </p>
            </article>
          ))}
        </div>

        {/* Personal signature */}
        <div
          data-reveal
          className="mt-8 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="font-display text-2xl font-bold tracking-[-0.09em]">
            em<span className="text-acid">.</span>
          </span>

          <span className="type-meta text-neutral">
            {t.closing}
          </span>
        </div>
      </Container>
    </section>
  );
}