"use client";

import { useRef, type ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HomeMotionProps = {
  children: ReactNode;
};

const EASE = {
  cinematic: "power4.out",
  reveal: "power3.out",
  mask: "power4.inOut",
} as const;

export function HomeMotion({
  children,
}: HomeMotionProps) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scope.current;

      if (!root) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const select = gsap.utils.selector(root);

          /* =========================================
             01 — TYPOGRAPHIC REVEALS
             ========================================= */

          select("section h2").forEach((heading) => {
            const lines = Array.from(
              heading.querySelectorAll(
                "[data-reveal-line]"
              )
            );

            if (lines.length > 0) {
              gsap.fromTo(
                lines,
                {
                  yPercent: 115,
                  rotate: 2,
                  transformOrigin: "left bottom",
                },
                {
                  yPercent: 0,
                  rotate: 0,
                  duration: 1.2,
                  stagger: 0.13,
                  ease: EASE.cinematic,
                  clearProps: "transform",
                  scrollTrigger: {
                    trigger: heading,
                    start: "top 90%",
                    once: true,
                  },
                }
              );

              return;
            }

            // Fallback for headings without line masks.
            gsap.fromTo(
              heading,
              {
                clipPath: "inset(0% 0% 100% 0%)",
                y: 24,
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 1.1,
                ease: EASE.cinematic,
                clearProps: "clipPath,transform",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          });

          /* =========================================
             02 — EDITORIAL CONTENT REVEALS
             ========================================= */

          select("[data-reveal]").forEach((element) => {
            gsap.fromTo(
              element,
              {
                y: 32,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.85,
                ease: EASE.reveal,
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: element,
                  start: "top 94%",
                  once: true,
                },
              }
            );
          });

          /* =========================================
             03 — PROJECT IMAGE CHOREOGRAPHY
             ========================================= */

          select("[data-project-cover]").forEach(
            (cover) => {
              const images = Array.from(
                cover.querySelectorAll("img")
              );

              const article = cover.closest("article");

              if (!article) return;

              const timeline = gsap.timeline({
                scrollTrigger: {
                  trigger: article,
                  start: "top 85%",
                  once: true,
                },
              });

              timeline.fromTo(
                cover,
                {
                  clipPath: "inset(0% 100% 0% 0%)",
                },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.15,
                  ease: EASE.mask,
                  clearProps: "clipPath",
                },
                0
              );

              if (images.length > 0) {
                timeline.fromTo(
                  images,
                  {
                    scale: 1.12,
                  },
                  {
                    scale: 1,
                    duration: 1.5,
                    ease: EASE.cinematic,
                    clearProps: "transform",
                  },
                  0
                );
              }
            }
          );

          /* =========================================
             04 — PROJECT INFORMATION
             ========================================= */

          select("[data-project-detail]").forEach(
            (detail) => {
              const elements = Array.from(
                detail.children
              );

              if (elements.length === 0) return;

              gsap.fromTo(
                elements,
                {
                  y: 28,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.85,
                  stagger: 0.12,
                  ease: EASE.reveal,
                  clearProps: "transform,opacity",
                  scrollTrigger: {
                    trigger: detail,
                    start: "top 94%",
                    once: true,
                  },
                }
              );
            }
          );

          /* =========================================
             05 — CREATIVE LAB ARCHIVE
             ========================================= */

          select("#creative-lab article").forEach(
            (article, index) => {
              const cover =
                article.querySelector("button");

              if (!cover) return;

              gsap.fromTo(
                cover,
                {
                  clipPath: "inset(100% 0% 0% 0%)",
                  y: 20,
                },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  y: 0,
                  duration: 1.1,
                  delay: (index % 2) * 0.1,
                  ease: EASE.cinematic,
                  clearProps: "clipPath,transform",
                  scrollTrigger: {
                    trigger: article,
                    start: "top 90%",
                    once: true,
                  },
                }
              );
            }
          );

          /* =========================================
             06 — SECTION LABELS
             ========================================= */

          select(
            "section:not(#hero)"
          ).forEach((section) => {
            const container = section.firstElementChild;
            const label = container?.firstElementChild;

            if (!label) return;

            gsap.fromTo(
              label,
              {
                opacity: 0,
                x: -16,
              },
              {
                opacity: 1,
                x: 0,
                duration: 0.7,
                ease: EASE.reveal,
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: section,
                  start: "top 95%",
                  once: true,
                },
              }
            );
          });

          /* =========================================
             07 — GLOBAL SCROLL PROGRESS
             ========================================= */

          const progress = root.querySelector(
            "[data-scroll-progress]"
          );

          if (progress) {
            gsap.fromTo(
              progress,
              {
                scaleX: 0,
              },
              {
                scaleX: 1,
                ease: "none",
                transformOrigin: "left center",
                scrollTrigger: {
                  start: 0,
                  end: "max",
                  scrub: 0.25,
                },
              }
            );
          }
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

  return (
    <main ref={scope} className="flex-1">
      <div
        aria-hidden="true"
        data-scroll-progress
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px] origin-left scale-x-0 bg-acid motion-reduce:hidden"
      />

      {children}
    </main>
  );
}