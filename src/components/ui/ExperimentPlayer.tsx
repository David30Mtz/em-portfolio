"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

type ExperimentPlayerProps = {
  title: string;
  poster: string;
  video: string;
  duration: string;
  playLabel: string;
  closeLabel: string;
};

export function ExperimentPlayer({
  title,
  poster,
  video,
  duration,
  playLabel,
  closeLabel,
}: ExperimentPlayerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);

  function openPlayer() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    dialog.showModal();
    setActive(true);
  }

  function closePlayer() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setActive(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openPlayer}
        aria-label={`${playLabel}: ${title}`}
        aria-haspopup="dialog"
        className="group relative isolate block aspect-[9/16] w-full overflow-hidden border border-grid bg-surface text-left"
      >
        <Image
          src={poster}
          alt=""
          fill
          sizes="(max-width: 767px) 45vw, (max-width: 1600px) 24vw, 380px"
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
        />

        <span
          aria-hidden="true"
          className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/30"
        />

        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-12 items-center justify-center rounded-full border border-white/70 bg-carbon/60 text-ivory transition-colors duration-200 group-hover:border-acid group-hover:bg-acid group-hover:text-carbon md:size-16">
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
        className="fixed inset-0 m-auto max-h-[95dvh] w-[min(92vw,480px)] max-w-none overflow-y-auto border border-grid bg-carbon p-0 text-ivory backdrop:bg-black/90"
      >
        <div className="flex items-center justify-between gap-4 border-b border-grid px-4 py-3">
          <span className="font-display text-lg font-semibold">
            {title}
          </span>

          <button
            type="button"
            onClick={closePlayer}
            aria-label={closeLabel}
            className="flex size-10 shrink-0 items-center justify-center border border-grid transition-colors hover:bg-acid hover:text-carbon"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {active && (
          <video
            src={video}
            poster={poster}
            controls
            autoPlay
            muted
            playsInline
            preload="metadata"
            aria-label={title}
            className="mx-auto block max-h-[75dvh] w-full bg-black object-contain"
          />
        )}
      </dialog>
    </>
  );
}