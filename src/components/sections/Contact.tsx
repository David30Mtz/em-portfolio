import {
  ArrowUpRight,
  ArrowDownToLine,
} from "lucide-react";

import { getTranslations } from "next-intl/server";

import { siteConfig } from "@/config/site";
import type { Locale } from "@/content/projects";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const copy = {
  es: {
    label: "Hablemos",
    description:
      "Las buenas ideas merecen una gran ejecución.",
    projectLabel: "Proyectos y colaboraciones",
    projectTitle: "¿Tienes una idea?",
    projectDescription:
      "Desde una experiencia digital hasta un sistema empresarial. Construyamos algo que genere valor.",
    projectAction: "Iniciar un proyecto",
    projectMessage:
      "Hola Edgar, me interesa platicar contigo sobre un proyecto.",
    projectSubject: "Nuevo proyecto / Colaboración",
    careerLabel: "Oportunidades profesionales",
    careerTitle: "¿Estás formando un equipo?",
    careerDescription:
      "Me interesa colaborar con personas que valoren la ingeniería, el diseño y la curiosidad.",
    careerAction: "Hablemos",
    careerSubject: "Oportunidad profesional",
    download: "Descargar CV",
    closing: "Abierto a nuevas oportunidades.",
    location: "León, Guanajuato — México",
  },
  en: {
    label: "Get in touch",
    description:
      "Good ideas deserve great execution.",
    projectLabel: "Projects and collaborations",
    projectTitle: "Have an idea?",
    projectDescription:
      "From a digital experience to a business management system. Let's build something that creates value.",
    projectAction: "Start a project",
    projectMessage:
      "Hi Edgar, I'd like to talk about a potential project.",
    projectSubject: "New project / Collaboration",
    careerLabel: "Career opportunities",
    careerTitle: "Building a team?",
    careerDescription:
      "I'm interested in working with people who value engineering, design and curiosity.",
    careerAction: "Let's talk",
    careerSubject: "Career opportunity",
    download: "Download CV",
    closing: "Open to new opportunities.",
    location: "León, Guanajuato — Mexico",
  },
} as const;

type ContactProps = {
  locale: Locale;
};

export async function Contact({ locale }: ContactProps) {
  const t = copy[locale];

  const labels = await getTranslations({
    locale,
    namespace: "Contact",
  });

  const { email, whatsapp } = siteConfig.contact;
  const cv = siteConfig.documents.cv[locale];

  const projectHref = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        t.projectMessage
      )}`
    : email
      ? `mailto:${email}?subject=${encodeURIComponent(
          t.projectSubject
        )}`
      : null;

  const careerHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(
        t.careerSubject
      )}`
    : siteConfig.social.linkedin || null;

  const socialLinks = [
    {
      label: "GitHub",
      href: siteConfig.social.github,
    },
    {
      label: "LinkedIn",
      href: siteConfig.social.linkedin,
    },
    {
      label: "Instagram",
      href: siteConfig.social.instagram,
    },
  ].filter((social) => Boolean(social.href));

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="overflow-hidden bg-acid py-20 text-carbon md:py-24 lg:py-28"
    >
      <Container>
        <SectionLabel
          index="05"
          label={t.label}
          theme="light"
        />

        {/* Final editorial statement */}
        <div className="relative mt-12 md:mt-16">
          <h2
            id="contact-title"
            className="font-display text-[clamp(1.85rem,7.5vw,10rem)] font-bold leading-[0.95] tracking-[-0.075em] lg:pr-24"
          >
            <span className="block overflow-hidden pb-[0.08em] pt-[0.05em]">
              <span data-reveal-line className="block">
                {labels("headlineFirst")}
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.08em]">
              <span data-reveal-line className="block">
                {labels("headlineSecond")}
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.1em]">
              <span data-reveal-line className="block">
                {labels("headlineThird")}
              </span>
            </span>
          </h2>

          <ArrowUpRight
            aria-hidden="true"
            data-reveal
            strokeWidth={0.7}
            className="absolute right-0 top-0 hidden size-[clamp(5rem,10vw,10rem)] lg:block"
          />
        </div>

        <p
          data-reveal
          className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-carbon/80 md:text-2xl"
        >
          {t.description}
        </p>

        {/* Two conversion paths */}
        <div className="mt-12 grid grid-cols-1 border-y border-carbon/30 md:mt-16 md:grid-cols-2">
          {/* Projects */}
          <article
            data-reveal
            className="flex flex-col items-start border-b border-carbon/30 py-8 md:border-b-0 md:py-10 md:pr-12"
          >
            <span className="type-meta text-carbon/70">
              01 / {t.projectLabel}
            </span>

            <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.05em] md:text-4xl lg:text-5xl">
              {t.projectTitle}
            </h3>

            <p className="mb-8 mt-4 max-w-md text-base leading-relaxed text-carbon/75">
              {t.projectDescription}
            </p>

            {projectHref && (
              <a
                href={projectHref}
                target={whatsapp ? "_blank" : undefined}
                rel={
                  whatsapp
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group mt-auto inline-flex min-h-14 items-center justify-between gap-8 border border-carbon bg-carbon px-6 py-4 text-sm font-semibold text-acid transition-colors hover:bg-transparent hover:text-carbon focus-visible:outline-carbon"
              >
                {t.projectAction}

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </a>
            )}
          </article>

          {/* Career */}
          <article
            data-reveal
            className="flex flex-col items-start py-8 md:border-l md:border-carbon/30 md:py-10 md:pl-12"
          >
            <span className="type-meta text-carbon/70">
              02 / {t.careerLabel}
            </span>

            <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.05em] md:text-4xl lg:text-5xl">
              {t.careerTitle}
            </h3>

            <p className="mb-8 mt-4 max-w-md text-base leading-relaxed text-carbon/75">
              {t.careerDescription}
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-5">
              {careerHref && (
                <a
                  href={careerHref}
                  target={
                    careerHref.startsWith("https://")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    careerHref.startsWith("https://")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group inline-flex min-h-14 items-center justify-between gap-8 border border-carbon px-6 py-4 text-sm font-semibold transition-colors hover:bg-carbon hover:text-acid focus-visible:outline-carbon"
                >
                  {t.careerAction}

                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </a>
              )}

              {cv && (
                <a
                  href={cv}
                  download
                  className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-carbon"
                >
                  <ArrowDownToLine
                    aria-hidden="true"
                    className="size-4"
                  />

                  {t.download}
                </a>
              )}
            </div>
          </article>
        </div>

        {/* Direct contact */}
        {email && (
          <div data-reveal className="mt-10">
            <a
              href={`mailto:${email}`}
              className="break-all font-display text-[clamp(1.25rem,3vw,3rem)] font-semibold tracking-[-0.04em] underline-offset-8 hover:underline focus-visible:outline-carbon"
            >
              {email}
            </a>
          </div>
        )}

        {/* Social links */}
        {socialLinks.length > 0 && (
          <div
            data-reveal
            className="mt-8 flex flex-wrap gap-x-8 gap-y-4"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-carbon"
              >
                {social.label}

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                />
              </a>
            ))}
          </div>
        )}

        {/* Closing metadata */}
        <div
          data-reveal
          className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-carbon/30 pt-6 md:mt-16"
        >
          <div className="space-y-2">
            <p className="type-meta flex items-center gap-3">
              <span
                aria-hidden="true"
                className="size-2 bg-carbon"
              />

              {t.closing}
            </p>

            <p className="type-meta text-carbon/65">
              {t.location}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="font-display text-5xl font-bold leading-none tracking-[-0.1em] md:text-6xl"
          >
            em.
          </span>
        </div>
      </Container>
    </section>
  );
}