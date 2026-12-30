import { getTranslations } from "next-intl/server";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { buttonStyles } from "@/components/ui/Button";
import { HeroMotion } from "@/components/motion/HeroMotion";

export async function Hero() {
  const t = await getTranslations("Home");

  return (
    <HeroMotion>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden"
      >
        <Container className="relative py-12 md:py-16 lg:py-20">

          {/* Technical metadata */}
          <div
            data-hero-meta
            className="type-meta mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-grid pb-5 md:mb-16"
          >
            <span className="flex items-center gap-3 text-neutral">
              <span className="size-1.5 bg-acid" />
              01 — {t("eyebrow")}
            </span>

            <span className="text-acid">
              {t("location")}
            </span>
          </div>

          {/* Decorative technical graphic */}
          <div
            aria-hidden="true"
            data-hero-graphic
            className="pointer-events-none absolute right-[var(--page-gutter)] top-1/2 -z-10 hidden aspect-square w-[30%] -translate-y-1/2 text-grid lg:block"
          >
            <svg
              viewBox="0 0 400 400"
              fill="none"
              className="size-full"
            >
              <g stroke="currentColor" strokeWidth="1">
                <circle cx="200" cy="200" r="190" />
                <circle cx="200" cy="200" r="150" />
                <circle cx="200" cy="200" r="110" />
                <circle cx="200" cy="200" r="70" />

                <path d="M0 200H400M200 0V400" />
                <path d="M65 65L335 335M335 65L65 335" />

                <rect
                  x="90"
                  y="90"
                  width="220"
                  height="220"
                  transform="rotate(45 200 200)"
                />
              </g>

              <circle
                cx="200"
                cy="10"
                r="4"
                fill="var(--color-acid)"
              />

              <circle
                cx="200"
                cy="200"
                r="4"
                fill="var(--color-acid)"
              />
            </svg>
          </div>

          {/* Main headline */}
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.25rem,9.2vw,10rem)] font-bold leading-[0.88] tracking-[-0.075em]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">
                {t("headlineFirst")}
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block text-acid">
                {t("headlineSecond")}
              </span>
            </span>
          </h1>

          <div
            data-hero-meta
            className="type-meta mt-5 text-neutral"
          >
            ENGINEERING × DESIGN × BUSINESS
          </div>

          {/* Editorial information */}
          <div className="acid-grid mt-12 border-t border-grid pt-8 md:mt-16">

            <div
              data-hero-detail
              className="col-span-4 md:col-span-3 lg:col-span-5"
            >
              <p className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                Edgar Martínez<span className="text-acid">.</span>
              </p>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral md:text-base">
                Full-Stack Developer & Creative Technologist.
              </p>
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
                className={`${buttonStyles("primary")} mt-6`}
              >
                {t("cta")}

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                />
              </a>
            </div>

            <div
              data-hero-detail
              className="hidden items-end justify-end md:col-span-1 md:flex lg:col-span-2"
            >
              <a
                href="#selected-work"
                aria-label={t("cta")}
                className="text-acid transition-transform duration-300 hover:translate-y-2"
              >
                <ArrowDownRight
                  aria-hidden="true"
                  strokeWidth={1}
                  className="size-16 lg:size-24"
                />
              </a>
            </div>
          </div>

        </Container>
      </section>
    </HeroMotion>
  );
}