"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, X, ArrowUpRight } from "lucide-react";

type ExperimentPlayerProps = {
  title: string;
  poster: string;
  preview: string;
  video: string;
  duration: string;
  playLabel: string;
  closeLabel: string;
};

export function ExperimentPlayer({
  title,
  poster,
  preview,
  video,
  duration,
  playLabel,
  closeLabel,
}: ExperimentPlayerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [active, setActive] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);

  function startPreview() {
    if (active) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const supportsHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (reducedMotion || !supportsHover) return;

    setHovered(true);
  }

  function stopPreview() {
    setHovered(false);
    setPreviewReady(false);
  }

  function openPlayer() {
    const dialog = dialogRef.current;
    const player = videoRef.current;

    if (!dialog || dialog.open || !player) return;

    stopPreview();

    dialog.showModal();
    setActive(true);

    player.src = video;
    player.muted = false;
    player.volume = 0.7;

    void player.play().catch(() => {
      // Native controls remain available.
    });
  }

  function closePlayer() {
    dialogRef.current?.close();
  }

  function handleClose() {
    const player = videoRef.current;

    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
    }

    setActive(false);
    stopPreview();

    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openPlayer}
        onPointerEnter={startPreview}
        onPointerLeave={stopPreview}
        aria-label={`${playLabel}: ${title}`}
        aria-haspopup="dialog"
        className="group relative isolate block aspect-[9/16] w-full overflow-hidden border border-grid bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid"
      >
        <Image
          src={poster}
          alt=""
          fill
          sizes="(max-width: 767px) 45vw, 24vw"
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
        />

        {hovered && !active && (
          <video
            src={preview}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => setPreviewReady(true)}
            className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-300 ${
              previewReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <span
          aria-hidden="true"
          className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/5"
        />

        <span
          aria-hidden="true"
          className="absolute left-3 top-3 flex items-center gap-2 bg-carbon/80 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-ivory"
        >
          <span
            className={`size-1.5 ${
              previewReady
                ? "bg-acid motion-safe:animate-pulse"
                : "bg-neutral"
            }`}
          />

          {previewReady ? "Preview" : "Motion"}
        </span>

        <span
          aria-hidden="true"
          className="absolute right-0 top-0 flex size-10 items-center justify-center bg-acid text-carbon transition-transform duration-300 motion-safe:md:translate-x-full motion-safe:md:group-hover:translate-x-0 motion-safe:md:group-focus-visible:translate-x-0"
        >
          <ArrowUpRight className="size-5" />
        </span>

        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-12 items-center justify-center rounded-full border border-white/70 bg-carbon/60 text-ivory transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-carbon motion-safe:group-hover:scale-90 md:size-16">
            <Play
              aria-hidden="true"
              fill="currentColor"
              strokeWidth={1}
              className="ml-0.5 size-5 md:size-6"
            />
          </span>
        </span>

        <span className="absolute bottom-3 right-3 bg-carbon px-2 py-1 font-mono text-[10px] text-ivory">
          {duration}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={handleClose}
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePlayer();
          }
        }}
        className="acid-player fixed inset-0 m-auto max-h-[95dvh] w-[min(92vw,480px)] max-w-none overflow-y-auto bg-transparent p-0 text-ivory backdrop:bg-black/90"
      >
        <div className="acid-player-content overflow-hidden border border-grid bg-carbon">
          <div className="flex items-center justify-between gap-4 border-b border-grid px-4 py-3">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-acid">
                Motion archive
              </span>

              <h3 className="mt-1 font-display text-lg font-semibold">
                {title}
              </h3>
            </div>

            <button
              type="button"
              onClick={closePlayer}
              aria-label={closeLabel}
              className="flex size-10 shrink-0 items-center justify-center border border-grid transition-colors hover:bg-acid hover:text-carbon"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <video
            ref={videoRef}
            poster={poster}
            controls
            playsInline
            preload="none"
            aria-label={title}
            className="mx-auto block max-h-[75dvh] w-full bg-black object-contain"
          />
        </div>
      </dialog>
    </>
  );
}