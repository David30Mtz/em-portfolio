import {
  getLocale,
  getTranslations,
} from "next-intl/server";

import {
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { HeroMotion } from "@/components/motion/HeroMotion";

const copy = {
  es: {
    lines: ["INGENIERÍA", "PARA", "CREAR."],
    concept: "Ingeniería y creatividad",
    disciplines: [
      "Sistemas",
      "Diseño",
      "Negocios",
    ],
    available: "Abierto a nuevas oportunidades",
    scroll: "Desplázate para explorar",
    edition: "Portafolio independiente",
  },
  en: {
    lines: ["ENGINEERED", "TO", "CREATE."],
    concept: "Engineering meets creativity",
    disciplines: [
      "Systems",
      "Design",
      "Business",
    ],
    available: "Open to new opportunities",
    scroll: "Scroll to explore",
    edition: "Independent portfolio",
  },
} as const;

export async function Hero() {
  const locale = await getLocale();
  const t = await getTranslations("Home");

  const content = copy[locale === "es" ? "es" : "en"];

  return (
    <HeroMotion>
      <section
        id="hero"
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden"
      >
        {/* Technical background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, #303030 1px, transparent 1px), linear-gradient(to bottom, #303030 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage:
              "radial-gradient(ellipse at 80% 40%, black, transparent 70%)",
          }}
        />

        <Container className="relative py-8 md:py-12 lg:py-16">
          {/* Top metadata */}
          <div
            data-hero-meta
            className="type-meta flex flex-wrap items-center justify-between gap-4 border-b border-grid pb-5"
          >
            <div className="flex items-center gap-3 text-neutral">
              <span className="size-1.5 bg-acid" />

              {content.edition}
            </div>

            <span className="text-acid">
              {t("location")}
            </span>
          </div>

          {/* Main composition */}
          <div
            data-hero-stage
            className="relative isolate py-12 md:py-16 lg:py-20"
          >
            {/* Animated technical geometry */}
            <div
              aria-hidden="true"
              data-hero-graphic
              className="pointer-events-none absolute -right-[15%] top-1/2 -z-10 aspect-square w-[90%] -translate-y-1/2 opacity-70 md:-right-[5%] md:w-[65%] lg:right-0 lg:w-[53%]"
            >
              <svg
                viewBox="0 0 600 600"
                fill="none"
                className="size-full overflow-visible"
              >
                <g
                  stroke="currentColor"
                  strokeWidth="0.8"
                  className="text-grid"
                >
                  <circle cx="300" cy="300" r="285" />
                  <circle cx="300" cy="300" r="245" />
                  <circle cx="300" cy="300" r="200" />
                  <circle cx="300" cy="300" r="145" />
                  <circle cx="300" cy="300" r="85" />

                  <path d="M0 300H600M300 0V600" />

                  <path d="M98 98L502 502M502 98L98 502" />

                  {Array.from(
                    { length: 48 },
                    (_, index) => {
                      const angle =
                        (index * Math.PI * 2) / 48;

                      const inner =
                        index % 4 === 0 ? 268 : 277;

                      return (
                        <line
                          key={index}
                          x1={
                            300 +
                            Math.cos(angle) * inner
                          }
                          y1={
                            300 +
                            Math.sin(angle) * inner
                          }
                          x2={
                            300 +
                            Math.cos(angle) * 285
                          }
                          y2={
                            300 +
                            Math.sin(angle) * 285
                          }
                        />
                      );
                    }
                  )}
                </g>

                {/* Outer rotating ring */}
                <g
                  data-hero-rotor
                  stroke="var(--color-acid)"
                  strokeWidth="1.2"
                >
                  <circle
                    cx="300"
                    cy="300"
                    r="245"
                    strokeDasharray="110 1429.38"
                  />

                  <circle
                    cx="300"
                    cy="300"
                    r="245"
                    strokeDasharray="25 1514.38"
                    transform="rotate(180 300 300)"
                  />

                  <circle
                    cx="545"
                    cy="300"
                    r="4"
                    fill="var(--color-acid)"
                  />

                  <circle
                    cx="55"
                    cy="300"
                    r="2"
                    fill="var(--color-acid)"
                  />
                </g>

                {/* Inner rotating geometry */}
                <g
                  data-hero-inner-rotor
                  stroke="var(--color-acid)"
                  strokeWidth="0.8"
                  opacity="0.5"
                >
                  <rect
                    x="160"
                    y="160"
                    width="280"
                    height="280"
                  />

                  <rect
                    x="160"
                    y="160"
                    width="280"
                    height="280"
                    transform="rotate(45 300 300)"
                  />

                  <circle
                    cx="300"
                    cy="300"
                    r="140"
                    strokeDasharray="4 10"
                  />
                </g>

                <g
                  data-hero-crosshair
                  stroke="var(--color-acid)"
                  strokeWidth="1"
                >
                  <path d="M285 300H315M300 285V315" />

                  <circle
                    cx="300"
                    cy="300"
                    r="4"
                    fill="var(--color-acid)"
                  />
                </g>

                <g
                  fill="var(--color-neutral)"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  <text x="310" y="25">
                    000°
                  </text>

                  <text x="310" y="585">
                    180°
                  </text>

                  <text x="20" y="290">
                    270°
                  </text>

                  <text x="550" y="290">
                    090°
                  </text>
                </g>
              </svg>
            </div>

            {/* Editorial identifier */}
            <div
              data-hero-meta
              className="type-meta mb-7 flex items-center gap-4 text-neutral md:mb-10"
            >
              <span className="text-acid">
                001
              </span>

              <span className="h-px w-8 bg-grid" />

              {content.concept}
            </div>

            {/* Three-line headline */}
            <h1
              id="hero-title"
              className="font-display text-[clamp(2.2rem,10vw,10.5rem)] font-bold leading-[0.84] tracking-[-0.085em]"
            >
              <span className="block overflow-hidden pb-[0.12em] pt-[0.1em]">
                <span
                  data-hero-line
                  className="block"
                >
                  {content.lines[0]}
                </span>
              </span>

              <span className="block overflow-hidden pb-[0.12em] pl-[9%]">
                <span
                  data-hero-line
                  className="block text-transparent"
                  style={{
                    WebkitTextStroke:
                      "1.2px var(--color-ivory)",
                  }}
                >
                  {content.lines[1]}
                </span>
              </span>

              <span className="block overflow-hidden pb-[0.12em] pl-[3%]">
                <span
                  data-hero-line
                  className="block text-acid"
                >
                  {content.lines[2]}
                </span>
              </span>
            </h1>

            {/* Disciplines */}
            <div
              data-hero-detail
              className="type-meta mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-neutral md:mt-8"
            >
              {content.disciplines.map(
                (discipline, index) => (
                  <span
                    key={discipline}
                    className="flex items-center gap-2"
                  >
                    <span className="text-acid">
                      0{index + 1}
                    </span>

                    {discipline}
                  </span>
                )
              )}
            </div>

            {/* Technical coordinates */}
            <div
              data-hero-meta
              aria-hidden="true"
              className="absolute bottom-10 right-0 hidden text-right font-mono text-[10px] leading-relaxed tracking-widest text-neutral lg:block"
            >
              <span className="block">
                EM / SYSTEM_002
              </span>

              <span className="block text-acid">
                21°07&apos; N / 101°41&apos; W
              </span>
            </div>
          </div>

          {/* Bottom editorial grid */}
          <div className="acid-grid border-t border-grid pt-7 md:pt-9">
            <div
              data-hero-detail
              className="col-span-4 md:col-span-3 lg:col-span-5"
            >
              <p className="font-display text-3xl font-semibold leading-none tracking-[-0.06em] md:text-4xl">
                Edgar Martínez
                <span className="text-acid">.</span>
              </p>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral md:text-base">
                {t("role")}
              </p>

              <div className="type-meta mt-5 flex items-center gap-3 text-neutral">
                <span className="size-1.5 bg-acid motion-safe:animate-pulse" />

                {content.available}
              </div>
            </div>

            <div
              data-hero-detail
              className="col-span-4 md:col-span-4 lg:col-span-5"
            >
              <p className="max-w-md text-base leading-relaxed text-ivory md:text-lg">
                {t("description")}
              </p>

              <a
                href="#selected-work"
                data-hero-cta
                className="group relative mt-6 inline-flex min-h-14 items-center justify-between gap-8 overflow-hidden border border-acid px-5 py-4 text-sm font-semibold text-acid transition-colors duration-300 hover:text-carbon"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-acid transition-transform duration-300 ease-cinematic group-hover:scale-y-100 motion-reduce:transition-none"
                />

                <span className="relative z-10">
                  {t("cta")}
                </span>

                <ArrowUpRight
                  aria-hidden="true"
                  className="relative z-10 size-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                />
              </a>
            </div>

            <div
              data-hero-detail
              className="hidden items-end justify-end md:col-span-1 md:flex lg:col-span-2"
            >
              <a
                href="#selected-work"
                aria-label={content.scroll}
                className="group text-acid"
              >
                <ArrowDownRight
                  aria-hidden="true"
                  strokeWidth={0.7}
                  className="size-16 transition-transform duration-500 ease-cinematic motion-safe:group-hover:translate-x-2 motion-safe:group-hover:translate-y-2 lg:size-24"
                />
              </a>
            </div>
          </div>
        </Container>
      </section>
    </HeroMotion>
  );
}