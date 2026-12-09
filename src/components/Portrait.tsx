"use client";

import { useState, type CSSProperties } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Person } from "@/content/committee";
import { cn } from "@/lib/utils";

/** Where a face sits in a typical committee photo, as a percentage of the frame. */
const FACE = { x: 50, y: 31 };

/**
 * Photos taken much wider than the rest (on stage, outdoors, full length). For each: the centre of the face
 * as a percentage of the image, and how far to zoom so that the face matches the other portraits.
 */
const reframe: Record<string, { x: number; y: number; zoom: number }> = {
  "/images/committee/dr-anand-nayyar.jpg": { x: 47, y: 19, zoom: 1.9 },
  "/images/committee/dr-fr-jossy-p-george.jpg": { x: 42, y: 39, zoom: 1.7 },
  "/images/committee/dr-muhammad-hafidz-fazli.jpg": { x: 49, y: 33, zoom: 2.2 },
  "/images/committee/manjunath-r-kounte.jpg": { x: 46, y: 41, zoom: 1.6 },
};

function framing(src: string): CSSProperties | undefined {
  const r = reframe[src];
  if (!r) return undefined;
  // Scale about the point that carries the face centre onto FACE.
  const origin = (face: number, target: number) => Math.min(100, Math.max(0, (r.zoom * face - target) / (r.zoom - 1)));
  return { transform: `scale(${r.zoom})`, transformOrigin: `${origin(r.x, FACE.x)}% ${origin(r.y, FACE.y)}%` };
}

function initials(name: string) {
  const parts = name
    .replace(/^((Dr|Prof|Fr|Mr|Ms|Mrs)\.?\s+)+/i, "")
    .split(/\s+/)
    .filter(Boolean);
  return (parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "");
}

/**
 * One person as a row: a small square photograph, the name, and a line of detail beneath it.
 * Without a photograph the initials are shown. `size="sm"` is for the long rosters.
 */
export default function Portrait({ person, detail, size = "md" }: { person: Person; detail?: string; size?: "md" | "sm" }) {
  const [failed, setFailed] = useState(false);
  const line = detail ?? person.org;
  return (
    <li className="flex items-center gap-3.5">
      <Avatar className={cn("overflow-hidden rounded-lg after:rounded-lg", size === "md" ? "size-14" : "size-11")}>
        {person.image && !failed ? (
          // The name is printed beside the photograph, so the image itself is decorative.
          <AvatarImage
            src={person.image}
            alt=""
            loading="lazy"
            className="rounded-lg object-cover object-[50%_20%]"
            style={framing(person.image)}
            onError={() => setFailed(true)}
          />
        ) : null}
        <AvatarFallback className="rounded-lg bg-accent font-heading text-base text-primary">{initials(person.name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="text-[0.95rem] leading-snug font-semibold">{person.name}</p>
        {line ? <p className="mt-0.5 text-[0.82rem] leading-snug text-muted-foreground">{line}</p> : null}
      </div>
    </li>
  );
}
