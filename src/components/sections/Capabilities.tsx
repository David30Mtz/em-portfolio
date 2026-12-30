import {
  ArrowDownRight,
  Code2,
  Workflow,
  MousePointer2,
  Orbit,
} from "lucide-react";

import { getTranslations } from "next-intl/server";

import type { Locale } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const copy = {
  es: {
    label: "Capacidades",
    description:
      "La tecnología es el medio. Resolver problemas reales es el objetivo.",
    closing:
      "Pensamiento estratégico. Ejecución técnica. Intención creativa.",
  },
  en: {
    label: "Capabilities",
    description:
      "Technology is the medium. Solving real problems is the objective.",
    closing:
      "Strategic thinking. Technical execution. Creative intention.",
  },
} as const;

const capabilities = [
  {
    index: "01",
    title: "fullstack",
    icon: Code2,
    description: {
      es: "Aplicaciones web que conectan interfaces, lógica de negocio y datos mediante arquitecturas mantenibles.",
      en: "Web applications connecting interfaces, business logic and data through maintainable architectures.",
    },
    disciplines: {
      es: ["Next.js", "React", "APIs", "PostgreSQL"],
      en: ["Next.js", "React", "APIs", "PostgreSQL"],
    },
  },
  {
    index: "02",
    title: "business",
    icon: Workflow,
    description: {
      es: "Transformación de procesos operativos y comerciales en herramientas digitales que simplifican el trabajo cotidiano.",
      en: "Transforming operational and commercial processes into digital tools that simplify everyday work.",
    },
    disciplines: {
      es: ["CRM", "Automatización", "Procesos empresariales"],
      en: ["CRM", "Automation", "Business workflows"],
    },
  },
  {
    index: "03",
    title: "interactive",
    icon: MousePointer2,
    description: {
      es: "Experiencias digitales que combinan identidad visual, interacción y narrativa para conectar con las personas.",
      en: "Digital experiences combining visual identity, interaction and storytelling to connect with people.",
    },
    disciplines: {
      es: ["UI/UX", "Diseño adaptable", "Interacción"],
      en: ["UI/UX", "Responsive design", "Interaction"],
    },
  },
  {
    index: "04",
    title: "creative",
    icon: Orbit,
    description: {
      es: "Exploración de las posibilidades expresivas del código mediante animación, composición visual y narrativa audiovisual.",
      en: "Exploring the expressive possibilities of code through animation, visual composition and audiovisual storytelling.",
    },
    disciplines: {
      es: ["GSAP", "Motion", "Remotion"],
      en: ["GSAP", "Motion", "Remotion"],
    },
  },
] as const;

type CapabilitiesProps = {
  locale: Locale;
};

export async function Capabilities({
  locale,
}: CapabilitiesProps) {
  const t = copy[locale];

  const labels = await getTranslations({
    locale,
    namespace: "Capabilities",
  });

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="bg-ivory py-20 text-carbon md:py-24 lg:py-28"
    >
      <Container>
        <SectionLabel
          index="02"
          label={t.label}
          theme="light"
        />

        <div className="acid-grid mt-12 gap-y-12 lg:mt-16">
          {/* Editorial statement */}
          <div className="col-span-full lg:col-span-5">
            <h2
              id="capabilities-title"
              className="font-display text-[clamp(3rem,6.5vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.075em]"
            >
              <span className="block overflow-hidden pb-[0.1em] pt-[0.05em]">
                <span data-reveal-line className="block">
                  {labels("headlineFirst")}
                </span>
              </span>

              <span className="block overflow-hidden pb-[0.1em]">
                <span data-reveal-line className="block">
                  {labels("headlineSecond")}
                </span>
              </span>
            </h2>

            <p
              data-reveal
              className="mt-8 max-w-sm text-lg leading-relaxed text-carbon/70 md:text-xl"
            >
              {t.description}
            </p>

            <ArrowDownRight
              aria-hidden="true"
              data-reveal
              strokeWidth={0.8}
              className="mt-12 hidden size-24 lg:block"
            />
          </div>

          {/* Capabilities index */}
          <div className="col-span-full lg:col-span-7">
            {capabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <article
                  key={capability.index}
                  data-reveal
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-4 border-t border-carbon/20 py-6 md:gap-6 md:py-8"
                >
                  <span className="type-meta pt-2 text-carbon/60">
                    {capability.index}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.04em] md:text-3xl xl:text-4xl">
                      {labels(capability.title)}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-carbon/70 md:text-base">
                      {capability.description[locale]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                      {capability.disciplines[locale].map(
                        (discipline) => (
                          <span
                            key={discipline}
                            className="font-mono text-[10px] uppercase tracking-wider text-carbon/65"
                          >
                            {discipline}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="flex size-10 items-center justify-center border border-carbon/20 transition-colors duration-200 group-hover:border-carbon group-hover:bg-carbon group-hover:text-acid md:size-12">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-5 md:size-6"
                    />
                  </div>
                </article>
              );
            })}

            <div className="border-t border-carbon/20" />
          </div>
        </div>

        {/* Editorial signature */}
        <div
          data-reveal
          className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-carbon/20 pt-6 md:mt-16"
        >
          <span className="bg-carbon px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-acid">
            {labels("signature")}
          </span>

          <p className="type-meta max-w-md text-carbon/65">
            {t.closing}
          </p>
        </div>
      </Container>
    </section>
  );
}