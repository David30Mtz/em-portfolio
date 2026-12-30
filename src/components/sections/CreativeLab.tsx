import { experiments } from "@/content/experiments";
import type { Locale } from "@/content/projects";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ExperimentPlayer } from "@/components/ui/ExperimentPlayer";

const copy = {
  es: {
    label: "Laboratorio creativo",
    description:
      "Un espacio para experimentar con las posibilidades expresivas del código. Animación, tipografía y narrativa audiovisual.",
    play: "Reproducir",
    close: "Cerrar reproductor",
    closing: "La creatividad también se programa.",
    sound: "Reproducción sin audio",
  },
  en: {
    label: "Creative lab",
    description:
      "A space to experiment with the expressive possibilities of code. Animation, typography and audiovisual storytelling.",
    play: "Play",
    close: "Close player",
    closing: "Creativity can be engineered.",
    sound: "Soundless playback",
  },
} as const;

type CreativeLabProps = {
  locale: Locale;
};

export function CreativeLab({
  locale,
}: CreativeLabProps) {
  const t = copy[locale];

  return (
    <section
      id="creative-lab"
      aria-labelledby="creative-lab-title"
      className="border-t border-grid bg-carbon py-20 text-ivory md:py-24 lg:py-28"
    >
      <Container>
        <SectionLabel index="04" label={t.label} />

        <div className="mb-12 mt-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <h2
            id="creative-lab-title"
            className="font-display text-[clamp(3rem,8vw,9rem)] font-bold leading-[0.9] tracking-[-0.075em]"
          >
            Always
            <span className="block text-acid">
              exploring.
            </span>
          </h2>

          <p className="max-w-sm text-base leading-relaxed text-neutral md:pb-2 md:text-lg">
            {t.description}
          </p>
        </div>

        {/* Archive metadata */}
        <div className="type-meta mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-grid pb-4 text-neutral">
          <span className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-1.5 bg-acid"
            />
            Motion archive / Vol. 001
          </span>

          <span>04 experiments — 2026</span>
        </div>

        {/* Motion archive */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5 lg:gap-x-6">
          {experiments.map((experiment) => (
            <article
              key={experiment.slug}
              className="min-w-0"
            >
              <ExperimentPlayer
                title={experiment.title}
                poster={experiment.poster}
                video={experiment.video}
                duration={experiment.duration}
                playLabel={t.play}
                closeLabel={t.close}
              />

              <div className="border-b border-grid pb-5 pt-4">
                <span className="type-meta text-acid">
                  EXP.{experiment.id}
                </span>

                <h3 className="mt-2 font-display text-xl font-semibold leading-tight tracking-[-0.045em] md:text-2xl lg:text-3xl">
                  {experiment.title}
                  <span className="text-acid">.</span>
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-neutral md:text-sm">
                  {experiment.category[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Archive signature */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap gap-2">
            {["React", "Remotion", "FFmpeg"].map(
              (technology) => (
                <span
                  key={technology}
                  className="border border-grid px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral"
                >
                  {technology}
                </span>
              )
            )}
          </div>

          <span className="type-meta text-neutral">
            {t.sound}
          </span>
        </div>

        <p className="mt-8 font-display text-xl font-medium tracking-tight text-ivory md:text-2xl">
          {t.closing}
        </p>
      </Container>
    </section>
  );
}