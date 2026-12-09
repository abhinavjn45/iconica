"use client";

import { useState, type CSSProperties } from "react";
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

export type PortraitVariant = "card" | "lead" | "entry" | "member";

/**
 * One person: photograph, name, a small label (role or country) and affiliation.
 * `card` is a portrait with the text below, `lead` sets the text beside the portrait, and `entry` is a
 * small portrait beside the text for longer lists, and `member` is a thumbnail and name for the roster. Without a photograph the frame shows the initials.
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
  return (
    <li className={`pf pf-${variant}`}>
      <div className={photo ? "pf-photo" : "pf-photo pf-none"}>
        {photo ? (
          // The name is printed beside the photograph, so the image itself is decorative.
          <img
            src={person.image}
            alt=""
            width={360}
            height={450}
            loading="lazy"
            decoding="async"
            style={framing(person.image)}
            onError={() => setFailed(true)}
          />
        ) : (
          <span aria-hidden="true">{initials(person.name)}</span>
        )}
      </div>
      <div className="pf-text">
        <p className="pf-name">{person.name}</p>
        {role ? <p className="pf-role">{role}</p> : null}
        {person.org ? <p className="pf-org">{person.org}</p> : null}
      </div>
    </li>
  );
}
