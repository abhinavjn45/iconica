"use client";

import { useState } from "react";
import type { Person } from "@/content/committee";

function initials(name: string) {
  const words = name.replace(/\b(Dr|Fr|Prof)\b\.?/g, "").replace(/\./g, " ").split(/\s+/).filter(Boolean);
  const long = words.filter((w) => w.length > 1);
  const pick = long.length >= 2 ? long : words;
  return ((pick[0]?.[0] ?? "") + (pick[1]?.[0] ?? "")).toUpperCase();
}

/** Framed portrait with name, role and affiliation. Shows initials if the photo cannot load. */
export default function Portrait({ person, label }: { person: Person; label?: string }) {
  const [failed, setFailed] = useState(false);
  const role = label ?? person.role;
  return (
    <li className="portrait">
      <div className="frame">
        {failed || !person.image ? (
          <span aria-hidden="true">{initials(person.name)}</span>
        ) : (
          <img src={person.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
        )}
      </div>
      <strong>{person.name}</strong>
      {role ? <em>{role}</em> : null}
      {person.org ? <small>{person.org}</small> : null}
    </li>
  );
}
