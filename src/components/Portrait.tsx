"use client";

import { useState, type CSSProperties } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import OrgLinks from "@/components/OrgLinks";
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

/** The photograph, or the initials when there is none or it fails to load. `className` sizes the frame. */
function Photo({ person, className, fallbackClassName }: { person: Person; className: string; fallbackClassName?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <Avatar className={cn("overflow-hidden rounded-lg after:rounded-[inherit]", className)}>
      {person.image && !failed ? (
        // The name is printed with the photograph, so the image itself is decorative.
        <AvatarImage
          src={person.image}
          alt=""
          loading="lazy"
          className="rounded-[inherit] object-cover object-[50%_20%]"
          style={framing(person.image)}
          onError={() => setFailed(true)}
        />
      ) : null}
      <AvatarFallback className={cn("rounded-[inherit] bg-accent font-heading text-base text-primary", fallbackClassName)}>
        {initials(person.name)}
      </AvatarFallback>
    </Avatar>
  );
}

/**
 * One person as a row: a small square photograph, the name, and a line of detail beneath it.
 * Without a photograph the initials are shown. `size="sm"` is for the long rosters.
 */
export default function Portrait({ person, detail, size = "md" }: { person: Person; detail?: string; size?: "md" | "sm" }) {
  const line = detail ?? person.org;
  return (
    <li className="flex items-center gap-3.5">
      <Photo person={person} className={size === "md" ? "size-14" : "size-11"} />
      <div className="min-w-0">
        <p className="text-[0.95rem] leading-snug font-semibold">{person.name}</p>
        {line ? <p className="mt-0.5 text-[0.82rem] leading-snug text-muted-foreground"><OrgLinks text={line} /></p> : null}
      </div>
    </li>
  );
}

/** One person as a card with a full portrait above the name: for the patrons and the conference leadership. */
export function PersonCard({ person, label }: { person: Person; label?: string }) {
  return (
    <li className="group overflow-hidden rounded-xl border bg-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_36px_-24px_rgba(8,19,48,0.45)]">
      <div className="overflow-hidden">
        <Photo
          person={person}
          className="aspect-[4/5] size-auto w-full rounded-none transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackClassName="text-3xl"
        />
      </div>
      <div className="border-t-[3px] border-amber px-4 pt-3.5 pb-4">
        {label ? <p className="eyebrow text-brass">{label}</p> : null}
        <p className="mt-1.5 font-heading text-[1.15rem] leading-tight font-medium">{person.name}</p>
        {person.org ? <p className="mt-1 text-[0.82rem] leading-snug text-muted-foreground"><OrgLinks text={person.org} /></p> : null}
      </div>
    </li>
  );
}

/**
 * One person as a bordered tile with a photograph, the name and up to two lines of detail: for the chairs.
 * `compact` is a smaller tile for the organising teams.
 */
export function PersonTile({ person, label, detail, compact }: { person: Person; label?: string; detail?: string; compact?: boolean }) {
  const line = detail ?? person.org;
  return (
    <li className={cn("flex items-center rounded-xl border bg-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_14px_28px_-20px_rgba(8,19,48,0.4)]", compact ? "gap-3 p-2.5" : "gap-4 p-3")}>
      <Photo person={person} className={cn("shrink-0", compact ? "h-[65px] w-[52px]" : "h-[76px] w-[61px]")} />
      <div className="min-w-0">
        {label ? <p className="mb-1 eyebrow text-[0.66rem]! tracking-[0.12em]! text-brass">{label}</p> : null}
        <p className="text-[0.95rem] leading-snug font-semibold">{person.name}</p>
        {line ? <p className="mt-0.5 text-[0.8rem] leading-snug text-muted-foreground"><OrgLinks text={line} /></p> : null}
      </div>
    </li>
  );
}
