"use client";

import { useRef, type ReactNode } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const SESSION_KEY = "acid-intro-v2";
const INTRO_EVENT = "acid:intro-complete";

const LEFT_CLIP =
  "polygon(0 0, calc(50% + 9.62dvh) 0, calc(50% - 9.62dvh) 100%, 0 100%)";

const RIGHT_CLIP =
  "polygon(calc(50% + 9.62dvh) 0, 100% 0, 100% 100%, calc(50% - 9.62dvh) 100%)";

type CinematicIntroProps = {
  children: ReactNode;
};

type IntroPanelProps = {
  side: "left" | "right";
};

function IntroPanel({ side }: IntroPanelProps) {
  return (
    <div
      data-intro-half={side}
      style={{
        clipPath:
          side === "left" ? LEFT_CLIP : RIGHT_CLIP,
      }}
      className="absolute inset-0 overflow-hidden bg-carbon"
    >
      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-grid) 1px, transparent 1px), linear-gradient(90deg, var(--color-grid) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Top metadata */}
      <div
        data-intro-meta
        className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-6 font-mono text-[10px] uppercase tracking-widest text-neutral md:px-12 md:py-10"
      >
        <span>EM / INTERSECTION</span>

        <span className="text-acid">
          SYSTEM_003
        </span>
      </div>

      {/* Center geometry */}
      <div
        data-intro-geometry
        className="absolute left-1/2 top-1/2 aspect-square w-[min(72vw,440px)] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="absolute inset-0 rounded-full border border-grid" />

        <div className="absolute inset-[12%] rounded-full border border-grid" />

        <div className="absolute inset-[24%] rotate-45 border border-grid" />

        <div className="absolute left-0 top-1/2 h-px w-full bg-grid" />

        <div className="absolute left-1/2 top-0 h-full w-px bg-grid" />
      </div>

      {/* Monogram */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <svg
          viewBox="-16 -15 195 135"
          fill="none"
          className="w-36 overflow-visible md:w-52 lg:w-64"
        >
          <path
            data-intro-e
            d="M65 0H0V104H65V86H18V61H54V43H18V18H65Z"
            fill="var(--color-ivory)"
          />

          <path
            data-intro-m
            d="M83 104V0H101L133 47L165 0H183V104H165V31L133 78L101 31V104Z"
            fill="var(--color-ivory)"
          />

          <path
            data-intro-slash
            d="M69 117L94 -13"
            stroke="var(--color-acid)"
            strokeWidth="5"
            strokeDasharray="140"
            strokeDashoffset="140"
          />
        </svg>
      </div>

      {/* Signature */}
      <div
        data-intro-signature
        className="absolute inset-x-0 top-[72%] text-center"
      >
        <span className="font-mono text-[10px] font-medium tracking-[0.35em] text-ivory md:text-xs">
          EDGAR MARTÍNEZ
        </span>
      </div>

      {/* Bottom metadata */}
      <div
        data-intro-meta
        className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-6 font-mono text-[10px] uppercase tracking-widest text-neutral md:px-12 md:py-10"
      >
        <span>LEÓN / MX</span>
        <span>2026 — 2027</span>
      </div>
    </div>
  );
}

export function CinematicIntro({
  children,
}: CinematicIntroProps) {
  const scope = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      const intro = overlay.current;

      if (!root || !intro) return;

      const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

      let alreadyPlayed = false;

      try {
        alreadyPlayed =
          sessionStorage.getItem(SESSION_KEY) === "true";
      } catch {
        // Storage is optional.
      }

      let notified = false;

      function notifyReady() {
        if (notified) return;

        notified = true;

        window.dispatchEvent(
          new Event(INTRO_EVENT)
        );
      }

      if (motionPreference.matches || alreadyPlayed) {
        gsap.set(intro, {
          display: "none",
        });

        notifyReady();

        return;
      }

      const select = gsap.utils.selector(intro);

      const left = select(
        '[data-intro-half="left"]'
      );

      const right = select(
        '[data-intro-half="right"]'
      );

      const letterE = select("[data-intro-e]");
      const letterM = select("[data-intro-m]");
      const slash = select("[data-intro-slash]");
      const signature = select("[data-intro-signature]");
      const metadata = select("[data-intro-meta]");
      const geometry = select("[data-intro-geometry]");
      const cut = select("[data-intro-cut]");

      const previousOverflow =
        document.body.style.overflow;

      let finished = false;

      function revealPage() {
        try {
          sessionStorage.setItem(
            SESSION_KEY,
            "true"
          );
        } catch {
          // The animation works without storage.
        }

        notifyReady();
      }

      function finish() {
        if (finished) return;

        finished = true;

        gsap.set(intro, {
          display: "none",
        });

        document.body.style.overflow =
          previousOverflow;

        revealPage();
      }

      document.body.style.overflow = "hidden";

      gsap.set(intro, {
        display: "block",
      });

      const timeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },

        onComplete: finish,
      });

      /* =========================================
         01 — IDENTITY ASSEMBLY
         ========================================= */

      timeline
        .fromTo(
          geometry,
          {
            opacity: 0,
            scale: 0.8,
            rotation: -20,
          },
          {
            opacity: 0.65,
            scale: 1,
            rotation: 0,
            duration: 0.8,
            ease: "expo.out",
          },
          0
        )

        .fromTo(
          letterE,
          {
            x: -60,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
          },
          0
        )

        .fromTo(
          letterM,
          {
            x: 60,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
          },
          0
        )

        .fromTo(
          metadata,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.35,
          },
          0.15
        )

        .fromTo(
          signature,
          {
            opacity: 0,
            y: 12,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
          },
          0.25
        )

        /* =========================================
           02 — INTERSECTION
           ========================================= */

        .fromTo(
          slash,
          {
            strokeDashoffset: 140,
          },
          {
            strokeDashoffset: 0,
            duration: 0.4,
            ease: "power2.inOut",
          },
          0.35
        )

        .fromTo(
          cut,
          {
            opacity: 0,
            scaleY: 0,
          },
          {
            opacity: 1,
            scaleY: 1,
            duration: 0.25,
            ease: "power3.inOut",
          },
          0.65
        )

        /* =========================================
           03 — SYNCHRONIZED HERO REVEAL
           ========================================= */

        .call(
          revealPage,
          [],
          0.9
        )

        /* =========================================
           04 — SPLIT SCREEN
           ========================================= */

        .to(
          left,
          {
            xPercent: -110,
            yPercent: 5,
            duration: 0.75,
            ease: "power4.inOut",
          },
          0.9
        )

        .to(
          right,
          {
            xPercent: 110,
            yPercent: -5,
            duration: 0.75,
            ease: "power4.inOut",
          },
          0.9
        )

        .to(
          cut,
          {
            opacity: 0,
            duration: 0.2,
            ease: "power2.out",
          },
          0.95
        );

      function handleKeyDown(event: KeyboardEvent) {
        if (event.key === "Escape") {
          timeline.progress(1);
        }
      }

      function handleMotionChange(
        event: MediaQueryListEvent
      ) {
        if (event.matches) {
          timeline.progress(1);
        }
      }

      window.addEventListener(
        "keydown",
        handleKeyDown
      );

      motionPreference.addEventListener(
        "change",
        handleMotionChange
      );

      return () => {
        window.removeEventListener(
          "keydown",
          handleKeyDown
        );

        motionPreference.removeEventListener(
          "change",
          handleMotionChange
        );

        document.body.style.overflow =
          previousOverflow;
      };
    },
    {
      scope,
    }
  );

  return (
    <div
      ref={scope}
      className="flex flex-1 flex-col"
    >
      <div
        ref={overlay}
        aria-hidden="true"
        className="fixed inset-0 z-[200] hidden overflow-hidden"
      >
        <IntroPanel side="left" />

        <IntroPanel side="right" />

        {/* Full-screen diagonal intersection */}
        <div
          data-intro-cut
          className="pointer-events-none absolute inset-0 origin-center bg-acid opacity-0"
          style={{
            clipPath:
              "polygon(calc(50% + 9.62dvh - 1px) 0, calc(50% + 9.62dvh + 1px) 0, calc(50% - 9.62dvh + 1px) 100%, calc(50% - 9.62dvh - 1px) 100%)",
          }}
        />
      </div>

      <div className="flex flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}