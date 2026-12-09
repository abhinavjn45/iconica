"use client";

import { useState, type CSSProperties } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Person } from "@/content/committee";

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

export type PortraitVariant = "card" | "entry" | "member";

/**
 * One person: photograph, name, a small label (role or country) and affiliation.
 * `card` is a portrait card with the text below, `entry` is a card row with a round photo, and `member`
 * is a compact row for the long roster. Without a photograph the initials are shown.
 */
export default function Portrait({
  person,
  label,
  variant = "card",
}: {
  person: Person;
  label?: string;
  variant?: PortraitVariant;
}) {
  const [failed, setFailed] = useState(false);
  const role = label ?? person.role;
  const photo = person.image && !failed;

  if (variant === "card") {
    return (
      <li className="flex">
        <Card className="w-full gap-0 py-0 shadow-xs transition-shadow hover:shadow-md">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            {photo ? (
              // The name is printed beside the photograph, so the image itself is decorative.
              <img
                src={person.image}
                alt=""
                width={360}
                height={450}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-[50%_25%]"
                style={framing(person.image)}
                onError={() => setFailed(true)}
              />
            ) : (
              <span aria-hidden="true" className="grid size-full place-items-center font-heading text-4xl text-muted-foreground">
                {initials(person.name)}
              </span>
            )}
          </div>
          <CardContent className="py-3.5">
            <p className="font-heading text-[1.05rem] leading-snug font-medium text-balance">{person.name}</p>
            {role ? (
              <Badge variant="secondary" className="mt-2 h-auto bg-accent py-0.5 font-mono text-[0.62rem] tracking-[0.07em] text-accent-foreground uppercase">
                {role}
              </Badge>
            ) : null}
            {person.org ? <p className="mt-2 text-[0.84rem] leading-snug text-muted-foreground">{person.org}</p> : null}
          </CardContent>
        </Card>
      </li>
    );
  }

  const avatar = (
    <Avatar className={variant === "entry" ? "size-14" : "size-9"}>
      {person.image ? <AvatarImage src={person.image} alt="" className="object-[50%_20%]" /> : null}
      <AvatarFallback className={variant === "entry" ? "font-heading text-base" : "text-[0.7rem]"}>
        {initials(person.name)}
      </AvatarFallback>
    </Avatar>
  );

  if (variant === "entry") {
    return (
      <li className="flex">
        <Card className="w-full flex-row items-center gap-3.5 px-4 py-3.5 shadow-xs">
          {avatar}
          <div className="min-w-0">
            <p className="font-heading text-[1.02rem] leading-snug font-medium">{person.name}</p>
            {person.org ? <p className="mt-0.5 text-[0.84rem] leading-snug text-muted-foreground">{person.org}</p> : null}
            {role ? (
              <p className="mt-1 font-mono text-[0.62rem] font-medium tracking-[0.08em] text-[#8f6a14] uppercase">{role}</p>
            ) : null}
          </div>
        </Card>
      </li>
    );
  }

  return (
    <li className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted">
      {avatar}
      <p className="text-[0.93rem] leading-snug font-medium">{person.name}</p>
    </li>
  );
}
