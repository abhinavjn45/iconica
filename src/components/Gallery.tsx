"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useSite } from "@/components/LiveContent";
import type { Photo } from "@/content/gallery";

// Shapes for the empty frames shown before the photos are added, so the wall still reads as one.
const placeholders = [1.5, 0.75, 1.33, 1.78, 1, 1.5, 0.67, 1.33, 1.5, 1.78, 0.75, 1.33, 1.5, 1, 1.78, 0.67];

/**
 * A justified photo wall: rows fill the full width and each photo keeps its own shape, in reading
 * order. A click opens a full-screen viewer with a filmstrip, arrow keys, swipe and Escape.
 */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const { photoSrc } = useSite();
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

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
    // Keep the current photo in view in the filmstrip, and fetch its neighbours ahead of time.
    strip.current?.children[open]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    for (const by of [1, -1]) new Image().src = photoSrc(photos[(open + by + photos.length) % photos.length], "large");
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step, photos, photoSrc]);

  // Each tile grows in proportion to its shape, so every row comes out the same height.
  const tile = (ratio: number): CSSProperties => ({ flexGrow: ratio * 100, flexBasis: `calc(${ratio} * var(--row))` });
  const wall =
    "flex flex-wrap gap-[clamp(4px,0.6vw,8px)] [--row:clamp(150px,22vw,300px)] after:flex-[99999_1_0] after:content-[''] max-sm:[--row:120px]";

  if (photos.length === 0) {
    return (
      <div className="relative">
        <ul className={wall} aria-hidden="true">
          {placeholders.map((r, i) => (
            <li key={i} style={tile(r)} className="relative overflow-hidden rounded-md bg-white/[0.04]">
              <span className="block" style={{ paddingBottom: `${100 / r}%` }} />
              <span className="shimmer absolute inset-0" style={{ animationDelay: `${(i % 6) * 0.25}s` }} />
            </li>
          ))}
        </ul>
        <p className="absolute inset-0 grid place-items-center text-center">
          <span className="rounded-full border border-white/15 bg-deep/80 px-6 py-3 text-[0.9rem] text-white/80 backdrop-blur">
            Photographs from ICONICA 2026 are on their way.
          </span>
        </p>
      </div>
    );
  }

  const current = open === null ? null : photos[open];
  const nav =
    "absolute top-1/2 z-10 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25 max-sm:hidden";

  return (
    <>
      <ul className={wall}>
        {photos.map((p, i) => (
          <li key={p.name} style={tile(p.w / p.h)}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-md bg-white/[0.04]"
              style={{ paddingBottom: `${(p.h / p.w) * 100}%` }}
            >
              <img
                src={photoSrc(p, "thumb")}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-110"
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-[linear-gradient(0deg,rgba(8,19,48,0.85),transparent)] px-3 pt-8 pb-2.5 text-left text-[0.8rem] text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {p.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        className="m-0 size-full max-h-none max-w-none overflow-hidden bg-[rgb(4,9,24)] p-0 text-white backdrop:bg-black/80"
        aria-label="Photo viewer"
      >
        <div
          className="grid size-full grid-rows-[auto_minmax(0,1fr)_auto]"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-6 px-5 py-4 text-[0.85rem] text-white/70">
            <span className="tabular-nums">
              {open === null ? null : `${open + 1} / ${photos.length}`}
            </span>
            <span className="truncate">{current?.alt}</span>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/25"
              aria-label="Close"
            >
              <X aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
            {current ? (
              <img
                key={current.name}
                src={photoSrc(current, "large")}
                alt={current.alt}
                width={current.w}
                height={current.h}
                className="fade-in absolute inset-0 m-auto max-h-full max-w-[calc(100%-2rem)] object-contain sm:max-w-[calc(100%-9rem)]"
              />
            ) : null}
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
          </div>

          {photos.length > 1 ? (
            <div ref={strip} className="flex gap-1.5 overflow-x-auto px-5 py-4 [scrollbar-width:none]">
              {photos.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Photo ${i + 1}`}
                  aria-current={i === open ? "true" : undefined}
                  className="h-14 shrink-0 cursor-pointer overflow-hidden rounded opacity-40 ring-amber transition hover:opacity-80 aria-[current=true]:opacity-100 aria-[current=true]:ring-2"
                  style={{ aspectRatio: `${p.w} / ${p.h}` }}
                >
                  <img src={photoSrc(p, "thumb")} alt="" loading="lazy" className="size-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
