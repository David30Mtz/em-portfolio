const SESSION_KEY = "acid-intro-v2";
const INTRO_EVENT = "acid:intro-complete";

export function waitForIntro(
  callback: () => void
): () => void {
  let executed = false;
  let cancelled = false;
  let fallback: number | undefined;
  let frame: number | undefined;

  function cleanup() {
    window.removeEventListener(INTRO_EVENT, start);

    if (fallback !== undefined) {
      window.clearTimeout(fallback);
    }
  }

  function start() {
    if (executed || cancelled) return;

    executed = true;
    cleanup();

    frame = window.requestAnimationFrame(() => {
      if (!cancelled) {
        callback();
      }
    });
  }

  let alreadyPlayed = false;

  try {
    alreadyPlayed =
      sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    // Storage is optional.
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.addEventListener(INTRO_EVENT, start, {
    once: true,
  });

  if (alreadyPlayed || reducedMotion) {
    start();
  } else {
    // Safety fallback, not the primary synchronization.
    fallback = window.setTimeout(start, 2500);
  }

  return () => {
    cancelled = true;

    cleanup();

    if (frame !== undefined) {
      window.cancelAnimationFrame(frame);
    }
  };
}