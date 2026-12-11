"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { useSite } from "@/components/LiveContent";
import type { Video } from "@/content/derive";

/** The player's address, set to start at once since it loads only when the visitor presses play. */
function playerUrl(video: Video) {
  if (video.host === "youtube") return `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`;
  const q = new URLSearchParams({ autoplay: "1", dnt: "1", title: "0", byline: "0", portrait: "0" });
  if (video.hash) q.set("h", video.hash);
  return `https://player.vimeo.com/video/${video.id}?${q}`;
}

/**
 * A wide, cinematic video frame (YouTube or Vimeo) that costs one cover image until it is played: the player
 * itself loads only after the click. The cover is YouTube's thumbnail, or `poster` for Vimeo, which has no
 * fixed thumbnail address. With no video, it shows a "coming soon" frame over the campus photograph.
 */
export default function Aftermovie({ video, title, note, poster }: { video: Video | null; title: string; note?: string; poster?: string }) {
  const [playing, setPlaying] = useState(false);
  const { media } = useSite();
  const frame =
    "relative aspect-video w-full overflow-hidden rounded-2xl bg-deep shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] ring-1 ring-white/10";

  if (playing && video) {
    return (
      <div className={frame}>
        <iframe
          className="absolute inset-0 size-full"
          src={playerUrl(video)}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  const ready = video !== null;
  const cover = video?.host === "youtube" ? `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg` : poster;
  const Tag = ready ? "button" : "div";
  return (
    <Tag
      {...(ready ? { type: "button" as const, onClick: () => setPlaying(true), "aria-label": `Play ${title}` } : {})}
      className={`${frame} group block text-left ${ready ? "cursor-pointer" : ""}`}
    >
      {ready && cover ? (
        <img
          src={cover}
          alt=""
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.src.includes("maxresdefault")) img.src = img.src.replace("maxresdefault", "hqdefault");
            else img.hidden = true;
          }}
          className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="kenburns absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${media("/images/campus.jpg", "", "c_limit,w_2000,f_auto,q_auto")})` }} aria-hidden="true" />
      )}
      <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,19,48,0.92),rgba(8,19,48,0.2)_55%,rgba(8,19,48,0.35))]" aria-hidden="true" />
      <span className="absolute inset-0 grid place-items-center">
        <span
          className={`grid size-[clamp(64px,9vw,96px)] place-items-center rounded-full transition-transform duration-300 ${
            ready ? "bg-amber text-deep group-hover:scale-110" : "border border-white/40 text-white/80 backdrop-blur-sm"
          }`}
        >
          <Play aria-hidden="true" className="ml-1 size-[40%] fill-current" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 p-[clamp(18px,3vw,36px)] text-white">
        <span>
          <span className="block text-[0.7rem] tracking-[0.22em] text-gold uppercase">Aftermovie</span>
          <span className="mt-1.5 block font-heading text-[clamp(1.4rem,2.6vw,2.2rem)] leading-tight">{title}</span>
        </span>
        <span className="text-[0.85rem] text-white/70">{ready ? note ?? "Watch the film" : "Coming soon"}</span>
      </span>
    </Tag>
  );
}
