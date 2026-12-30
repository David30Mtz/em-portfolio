"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type HeroMotionProps = {
  children: ReactNode;
};

export function HeroMotion({
  children,
}: HeroMotionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: {
              ease: "power4.out",
            },
          });

          timeline
            .from(
              "[data-hero-meta]",
              {
                opacity: 0,
                y: 12,
                duration: 0.55,
                stagger: 0.1,
              },
              0
            )
            .from(
              "[data-hero-line]",
              {
                yPercent: 115,
                duration: 1.15,
                stagger: 0.13,
              },
              0.08
            )
            .from(
              "[data-hero-graphic]",
              {
                opacity: 0,
                scale: 0.9,
                duration: 1.4,
                ease: "power2.out",
              },
              0.15
            )
            .from(
              "[data-hero-detail]",
              {
                opacity: 0,
                y: 20,
                duration: 0.7,
                stagger: 0.1,
              },
              0.65
            );
        },
        scope
      );

      return () => media.revert();
    },
    { scope }
  );

  return <div ref={scope}>{children}</div>;
}