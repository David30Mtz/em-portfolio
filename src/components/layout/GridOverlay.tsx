"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";

export function GridOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.altKey &&
        !event.repeat &&
        event.key.toLowerCase() === "g"
      ) {
        event.preventDefault();
        setVisible((previous) => !previous);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      <Container className="h-full">
        <div className="acid-grid h-full">
          {Array.from({ length: 12 }, (_, index) => (
            <div
              key={index}
              className={`
                relative h-full border-x
                border-acid/20 bg-acid/5
                ${index >= 4 ? "hidden md:block" : ""}
                ${index >= 8 ? "md:hidden lg:block" : ""}
              `}
            >
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-acid">
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      </Container>

      <div className="absolute bottom-4 right-4 bg-acid px-3 py-2 font-mono text-xs text-carbon">
        GRID / ALT + G
      </div>
    </div>
  );
}