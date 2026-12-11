"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { photoSrc, type Photo } from "@/content/gallery";

/**
 * A grid of small photos that load as they scroll into view. A click opens the large version in a
 * full-screen viewer, with arrow keys and Escape. With no photos, it shows empty frames.
 */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = useCallback((i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  }, []);
  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  if (photos.length === 0) {
    return (
      <div className="grid grid-cols-4 gap-3 max-[900px]:grid-cols-3 max-sm:grid-cols-2">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="grid aspect-[4/3] place-items-center rounded-lg bg-paper text-[0.78rem] text-muted-foreground">
            {i === 0 ? "Photos coming soon" : null}
          </div>
        ))}
      </div>
    );
  }

  const current = open === null ? null : photos[open];
  const nav = "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20";

  return (
    <>
      <ul className="grid grid-cols-4 gap-3 max-[900px]:grid-cols-3 max-sm:grid-cols-2">
        {photos.map((p, i) => (
          <li key={p.name}>
            <button type="button" onClick={() => show(i)} className="group block w-full cursor-zoom-in overflow-hidden rounded-lg bg-paper">
              <img
                src={photoSrc(p, "thumb")}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                width={600}
                height={450}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 size-full max-h-none max-w-none bg-[rgba(8,19,48,0.96)] p-0 backdrop:bg-transparent"
        aria-label="Photo viewer"
      >
        {current ? (
          <figure className="pointer-events-none grid size-full place-items-center p-[clamp(12px,5vw,72px)]">
            <img
              key={current.name}
              src={photoSrc(current, "large")}
              alt={current.alt}
              width={current.w}
              height={current.h}
              className="pointer-events-auto max-h-full max-w-full rounded-md object-contain"
            />
            <figcaption className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[0.8rem] text-white/70">
              {open! + 1} / {photos.length}
            </figcaption>
          </figure>
        ) : null}
        <button type="button" onClick={() => dialog.current?.close()} className={`${nav} top-8 right-4`} aria-label="Close">
          <X aria-hidden="true" />
        </button>
        {photos.length > 1 ? (
          <>
            <button type="button" onClick={() => step(-1)} className={`${nav} left-4`} aria-label="Previous photo">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} className={`${nav} right-4`} aria-label="Next photo">
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
