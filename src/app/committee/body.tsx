"use client";

import Portrait, { PersonCard, PersonTile } from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";
import { Page, title } from "@/components/blocks";
import type { Person } from "@/content/derive";
import { cn } from "@/lib/utils";
import { useSite } from "@/components/LiveContent";

// Headings for the roles as the source names them.
const roleHeadings: Record<string, string> = {
  "Program Chair": "Program Chairs",
  Publication: "Publication Chairs",
  "Track Chair": "Track Chairs",
  Publicity: "Publicity Chairs",
  "Committee Member": "Committee Members",
};

// Grids for each kind of entry, from widest to narrowest screens.
const grid = {
  cards5: "grid grid-cols-5 gap-5 max-[1100px]:grid-cols-4 max-[860px]:grid-cols-3 max-[560px]:grid-cols-2 max-[560px]:gap-3.5",
  cards4: "grid max-w-[calc(4/5*100%+4px)] grid-cols-4 gap-5 max-[1100px]:max-w-none max-[860px]:grid-cols-3 max-[560px]:grid-cols-2 max-[560px]:gap-3.5",
  tiles: "grid grid-cols-4 gap-4 max-[1100px]:grid-cols-3 max-[860px]:grid-cols-2 max-[560px]:grid-cols-1",
  // As wide as each name, so that names stay on one line; full width on phones.
  team: "flex flex-wrap gap-4 [&>li]:pr-5 [&_p]:whitespace-nowrap max-[480px]:[&>li]:w-full max-[480px]:[&_p]:whitespace-normal",
  roster:
    "grid grid-cols-5 gap-x-6 gap-y-4 max-[1100px]:grid-cols-4 max-[860px]:grid-cols-3 max-[640px]:grid-cols-2 max-[420px]:grid-cols-1",
};

/** Split a list of people by role, keeping the order in which roles first appear. */
function byRole(people: Person[]) {
  const groups = new Map<string, Person[]>();
  for (const p of people) groups.set(p.role, [...(groups.get(p.role) ?? []), p]);
  return [...groups.entries()];
}

/** Make a role singular or plural to suit the number of people holding it. */
function plural(role: string, n: number) {
  return n > 1 && !role.endsWith("s") ? `${role}s` : role;
}

/** A committee: its heading, an optional note, then its people. */
function Section({ id, heading, note, children }: { id: string; heading: string; note?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-[clamp(56px,6vw,80px)]! first:mt-0!">
      <Reveal>
        <div className="border-b-2 border-deep pb-3">
          <h2 id={`${id}-title`} className={cn(title.h3, "text-[clamp(1.45rem,2.4vw,1.85rem)] font-normal")}>
            {heading}
          </h2>
        </div>
        {note ? <p className="mt-3 max-w-[44em] text-[0.92rem] text-muted-foreground">{note}</p> : null}
      </Reveal>
      <div className="mt-6 space-y-9">{children}</div>
    </section>
  );
}

/** People who share a role within a committee: a small gold label, then the list. */
function Group({ label, className, children }: { label?: string; className: string; children: ReactNode }) {
  return (
    <Reveal>
      {label ? (
        <h3 className="mb-4 flex items-center gap-3 eyebrow text-brass after:h-px after:grow after:bg-border">
          {label}
        </h3>
      ) : null}
      <ul className={className}>{children}</ul>
    </Reveal>
  );
}

/** The page itself, kept up to date from the sheet while it is open. */
export default function CommitteePageBody() {
  const site = useSite();
  const { committees } = site;
  const [patrons, leadership, tpc, steering, organising] = committees;
  // The organising committee's roles in the sheet's order. A role held by several people gets its own
  // labelled group; roles held by one person each that follow one another share an unlabelled row.
  const blocks: { role?: string; people: Person[] }[] = [];
  for (const [role, people] of byRole(organising.people)) {
    const last = blocks.at(-1);
    if (people.length > 1) blocks.push({ role, people });
    else if (last && !last.role) last.people.push(...people);
    else blocks.push({ people: [...people] });
  }
  const countries = new Set(tpc.people.map((p) => p.role).filter(Boolean)).size;

  return (
    <Page
      a="Organising"
      b="Committee"
      section="about"
      path="/committee/"
      wide
      intro="The people and teams bringing together researchers, practitioners and innovators for the Second International Conference on Next-Gen Intelligent Computing and Applications."
    >
      <Section id="patrons" heading="Chief Patron & Patrons">
        <Group className={grid.cards5}>
          {patrons.people.map((p) => (
            <PersonCard key={p.name} person={p} label={p.role} />
          ))}
        </Group>
      </Section>

      <Section id="leadership" heading="Conference Leadership">
        <Group className={grid.cards4}>
          {leadership.people.map((p) => (
            <PersonCard key={p.name} person={p} label={p.role} />
          ))}
        </Group>
      </Section>

      <Section
        id="programme"
       
        heading="Technical Programme Committee"
       
        note={`Chairs from ${countries} countries who lead the review of submitted papers.`}
      >
        <Group className={grid.tiles}>
          {tpc.people.map((p) => (
            // The source lists each chair's country in the role field.
            <PersonTile key={p.name} person={p} label={p.role} />
          ))}
        </Group>
      </Section>

      <Section id="steering" heading={steering.title}>
        <Group className={grid.tiles}>
          {steering.people.map((p) => (
            <PersonTile key={p.name} person={p} />
          ))}
        </Group>
      </Section>

      <Section id="organising" heading="Organising Committee">
        {blocks.map(({ role, people }) => {
          if (!role)
            return (
              <Group key={people[0].name} className={grid.tiles}>
                {people.map((p) => (
                  <PersonTile key={p.name} person={p} label={p.role} />
                ))}
              </Group>
            );
          const label = roleHeadings[role] ?? plural(role, people.length);
          const roster = people.length > 8;
          return (
            <Group key={role} label={label} className={roster ? grid.roster : grid.team}>
              {people.map((p) =>
                roster ? <Portrait key={p.name} person={p} size="sm" /> : <PersonTile key={p.name} person={p} compact />,
              )}
            </Group>
          );
        })}
      </Section>
    </Page>
  );
}
