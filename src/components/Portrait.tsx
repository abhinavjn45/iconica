"use client";

import { useState } from "react";
import type { Person } from "@/content/committee";

function initials(name: string) {
  const parts = name.replace(/^(Dr|Prof|Fr|Mr|Ms|Mrs)\.?\s+/gi, "").replace(/^(Fr)\.?\s+/i, "").split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** A person with photo, name, role and affiliation. `compact` is the small row used in long lists. Shows initials if there is no photo. */
export default function Portrait({ person, label, compact }: { person: Person; label?: string; compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  const role = label ?? person.role;
  return (
    <li className={compact ? "person" : "portrait"}>
      <div className="frame">
        {failed || !person.image ? (
          <span aria-hidden="true">{initials(person.name)}</span>
        ) : (
          <img src={person.image} alt="" loading="lazy" onError={() => setFailed(true)} />
        )}
      </div>
      <div className="who">
        <strong>{person.name}</strong>
        {role ? <em>{role}</em> : null}
        {person.org ? <small>{person.org}</small> : null}
      </div>
    </li>
  );
}
