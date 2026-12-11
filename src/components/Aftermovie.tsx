"use client";

import { Play } from "lucide-react";
import { useState } from "react";

/**
 * A YouTube video that costs one thumbnail image until it is played: the player itself loads only
 * after the click. With no id, it shows a "coming soon" frame.
 */
export default function Aftermovie({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const frame = "relative aspect-video w-full overflow-hidden rounded-xl border-b-[3px] border-amber bg-deep";

  if (!id) {
    return (
      <div className={`${frame} grid place-items-center text-center text-white`}>
        <div>
          <Play aria-hidden="true" className="mx-auto size-10 text-gold" />
          <p className="mt-3 text-[0.9rem] text-white/75">The aftermovie will be added here soon.</p>
        </div>
      </div>
    );
  }

  if (playing) {
    return (
      <div className={frame}>
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button type="button" className={`${frame} group block cursor-pointer`} onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        onError={(e) => (e.currentTarget.hidden = true)}
        className="absolute inset-0 size-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-16 place-items-center rounded-full bg-amber text-deep shadow-lg transition-transform group-hover:scale-110">
          <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
        </span>
      </span>
    </button>
  );
}
