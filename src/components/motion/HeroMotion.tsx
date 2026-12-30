"use client";

import { useRef, type ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { waitForIntro } from "@/lib/intro";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HeroMotionProps = {
  children: ReactNode;
};

export function HeroMotion({
  children,
}: HeroMotionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;

      if (!root) return;

      const media = gsap.matchMedia();

      media.add(
        {
          motion:
            "(prefers-reduced-motion: no-preference)",
          desktop:
            "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
        },
        (context) => {
          if (!context.conditions?.motion) return;

          const select = gsap.utils.selector(root);

          const hero =
            root.querySelector<HTMLElement>("#hero");

          const stage =
            root.querySelector<HTMLElement>(
              "[data-hero-stage]"
            );

          const graphic =
            root.querySelector<HTMLElement>(
              "[data-hero-graphic]"
            );

          if (!hero || !stage || !graphic) return;

          const lines = select("[data-hero-line]");
          const metadata = select("[data-hero-meta]");
          const details = select("[data-hero-detail]");
          const rotor = select("[data-hero-rotor]");

          const innerRotor = select(
            "[data-hero-inner-rotor]"
          );

          const crosshair = select(
            "[data-hero-crosshair]"
          );

          let removePointerListeners:
            | (() => void)
            | undefined;

          /* =========================================
             01 — OPENING SEQUENCE
             ========================================= */

          const opening = gsap.timeline({
            paused: true,
            defaults: {
              ease: "power4.out",
            },
          });

          opening
            .fromTo(
              metadata,
              {
                opacity: 0,
                y: -12,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.06,
                clearProps: "transform,opacity",
              },
              0
            )

            .fromTo(
              graphic,
              {
                opacity: 0,
                scale: 0.72,
                rotation: -35,
              },
              {
                opacity: 0.7,
                scale: 1,
                rotation: 0,
                duration: 2,
                ease: "expo.out",
              },
              0.05
            )

            .fromTo(
              lines,
              {
                yPercent: 130,
                skewY: 7,
                transformOrigin: "left bottom",
              },
              {
                yPercent: 0,
                skewY: 0,
                duration: 1.3,
                stagger: 0.16,
                clearProps: "transform",
              },
              0.2
            )

            .fromTo(
              crosshair,
              {
                scale: 0,
                opacity: 0,
                svgOrigin: "300 300",
              },
              {
                scale: 1,
                opacity: 1,
                duration: 0.8,
                ease: "back.out(1.7)",
              },
              0.7
            )

            .fromTo(
              details,
              {
                opacity: 0,
                y: 28,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.85,
                stagger: 0.1,
                clearProps: "transform,opacity",
              },
              0.95
            );

          /* =========================================
             02 — SYNCHRONIZED INITIALIZATION
             ========================================= */

          const cancelIntro = waitForIntro(() => {
            context.add(() => {
              opening.play(0);

              /* =====================================
                 03 — LIVING GEOMETRY
                 ===================================== */

              const outerRotation = gsap.to(rotor, {
                rotation: 360,
                svgOrigin: "300 300",
                duration: 40,
                ease: "none",
                repeat: -1,
                paused: true,
              });

              const innerRotation = gsap.to(
                innerRotor,
                {
                  rotation: -360,
                  svgOrigin: "300 300",
                  duration: 65,
                  ease: "none",
                  repeat: -1,
                  paused: true,
                }
              );

              const visibility = ScrollTrigger.create({
                trigger: hero,
                start: "top bottom",
                end: "bottom top",

                onToggle: (self) => {
                  outerRotation.paused(!self.isActive);
                  innerRotation.paused(!self.isActive);
                },
              });

              outerRotation.paused(
                !visibility.isActive
              );

              innerRotation.paused(
                !visibility.isActive
              );

              /* =====================================
                 04 — SCROLL DEPARTURE
                 ===================================== */

              gsap.fromTo(
                stage,
                {
                  y: 0,
                  opacity: 1,
                },
                {
                  y: -70,
                  opacity: 0.25,
                  ease: "none",
                  scrollTrigger: {
                    trigger: hero,
                    start: "center top",
                    end: "bottom top",
                    scrub: 0.8,
                  },
                }
              );

              /* =====================================
                 05 — POINTER RESPONSE
                 ===================================== */

              if (context.conditions?.desktop) {
                const moveX = gsap.quickTo(
                  graphic,
                  "x",
                  {
                    duration: 1.2,
                    ease: "power3.out",
                  }
                );

                const moveY = gsap.quickTo(
                  graphic,
                  "y",
                  {
                    duration: 1.2,
                    ease: "power3.out",
                  }
                );

                function handlePointerMove(
                  event: PointerEvent
                ) {
                  const bounds =
                    hero!.getBoundingClientRect();

                  const x =
                    (event.clientX - bounds.left) /
                      bounds.width -
                    0.5;

                  const y =
                    (event.clientY - bounds.top) /
                      bounds.height -
                    0.5;

                  moveX(x * 40);
                  moveY(y * 30);
                }

                function handlePointerLeave() {
                  moveX(0);
                  moveY(0);
                }

                hero.addEventListener(
                  "pointermove",
                  handlePointerMove
                );

                hero.addEventListener(
                  "pointerleave",
                  handlePointerLeave
                );

                removePointerListeners = () => {
                  hero.removeEventListener(
                    "pointermove",
                    handlePointerMove
                  );

                  hero.removeEventListener(
                    "pointerleave",
                    handlePointerLeave
                  );
                };
              }

              ScrollTrigger.refresh();
            });
          });

          /* =========================================
             06 — CLEANUP
             ========================================= */

          return () => {
            cancelIntro();
            removePointerListeners?.();
          };
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      scope,
    }
  );

  return <div ref={scope}>{children}</div>;
}