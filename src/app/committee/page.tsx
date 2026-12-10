import Portrait, { PersonCard, PersonTile } from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";
import { Page, title } from "@/components/blocks";
import { committees, type Person } from "@/content/committee";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Organising Committee",
  description:
    "Patrons, conference chairs, technical programme committee, steering committee and organising team of ICONICA 2027.",
  path: "/committee/",
});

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
  team: "grid grid-cols-5 gap-4 max-[1100px]:grid-cols-4 max-[860px]:grid-cols-3 max-[640px]:grid-cols-2 max-[420px]:grid-cols-1",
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

function Count({ n }: { n: number }) {
  return <span className="font-mono text-[0.72rem] font-medium tracking-[0.06em] text-muted-foreground tabular-nums">{String(n).padStart(2, "0")}</span>;
}

/** A numbered committee: a heading with its number and the head count, an optional note, then its people. */
function Section({ id, n, heading, count, note, children }: { id: string; n: number; heading: string; count: number; note?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-[clamp(56px,6vw,80px)]! first:mt-0! [nav+&]:mt-[clamp(40px,4.5vw,56px)]!">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b-2 border-deep pb-3">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-[0.8rem] font-medium tracking-[0.08em] text-amber">{String(n).padStart(2, "0")}</span>
            <h2 id={`${id}-title`} className={cn(title.h3, "text-[clamp(1.45rem,2.4vw,1.85rem)] font-normal")}>
              {heading}
            </h2>
          </div>
          <p className="shrink-0 pb-1 text-[0.8rem] text-muted-foreground max-[560px]:hidden">
            {count} {count === 1 ? "member" : "members"}
          </p>
        </div>
        {note ? <p className="mt-3 max-w-[44em] text-[0.92rem] text-muted-foreground">{note}</p> : null}
      </Reveal>
      <div className="mt-6 space-y-9">{children}</div>
    </section>
  );
}

/** People who share a role within a committee: a small gold label with the head count, then the list. */
function Group({ label, count, className, children }: { label?: string; count?: number; className: string; children: ReactNode }) {
  return (
    <Reveal>
      {label ? (
        <h3 className="mb-4 flex items-center gap-3 eyebrow text-brass after:h-px after:grow after:bg-border">
          {label}
          {count ? <Count n={count} /> : null}
        </h3>
      ) : null}
      <ul className={className}>{children}</ul>
    </Reveal>
  );
}

export default function CommitteePage() {
  const [patrons, leadership, tpc, steering, organising] = committees;
  const roles = byRole(organising.people);
  // The single-person chairs open the organising committee together; the larger roles follow in groups.
  const heads = roles.filter(([, people]) => people.length === 1).flatMap(([, people]) => people);
  const teams = roles.filter(([, people]) => people.length > 1);
  const countries = new Set(tpc.people.map((p) => p.role).filter(Boolean)).size;

  const sections = [
    { id: "patrons", label: "Patrons", count: patrons.people.length },
    { id: "leadership", label: "Leadership", count: leadership.people.length },
    { id: "programme", label: "Technical Programme", count: tpc.people.length },
    { id: "steering", label: "Steering", count: steering.people.length },
    { id: "organising", label: "Organising", count: organising.people.length },
  ];

  return (
    <Page
      a="Organising"
      b="Committee"
      section="about"
      path="/committee/"
      wide
      intro="The people and teams bringing together researchers, practitioners and innovators for the Second International Conference on Next-Gen Intelligent Computing and Applications."
    >
      {/* Jump links to each committee, with its head count. */}
      <nav aria-label="Committees" className="print:hidden">
        <ol className="grid grid-cols-5 overflow-hidden rounded-xl border bg-card [scrollbar-width:none] max-[860px]:flex max-[860px]:overflow-x-auto">
          {sections.map((s, i) => (
            <li key={s.id} className="border-r last:border-r-0 max-[860px]:min-w-[150px] max-[860px]:shrink-0 max-[860px]:grow">
              <a
                href={`#${s.id}`}
                className="group flex h-full flex-col gap-1 px-4 py-3.5 no-underline transition-colors hover:bg-accent/50"
              >
                <span className="font-mono text-[0.7rem] tracking-[0.08em] text-amber">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.9rem] leading-snug font-semibold text-foreground group-hover:text-primary">{s.label}</span>
                <span className="text-[0.78rem] text-muted-foreground">{s.count} members</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="patrons" n={1} heading="Chief Patron & Patrons" count={patrons.people.length}>
        <Group className={grid.cards5}>
          {patrons.people.map((p) => (
            <PersonCard key={p.name} person={p} label={p.role} />
          ))}
        </Group>
      </Section>

      <Section id="leadership" n={2} heading="Conference Leadership" count={leadership.people.length}>
        <Group className={grid.cards4}>
          {leadership.people.map((p) => (
            <PersonCard key={p.name} person={p} label={p.role} />
          ))}
        </Group>
      </Section>

      <Section
        id="programme"
        n={3}
        heading="Technical Programme Committee"
        count={tpc.people.length}
        note={`Chairs from ${countries} countries who lead the review of submitted papers.`}
      >
        <Group className={grid.tiles}>
          {tpc.people.map((p) => (
            // The source lists each chair's country in the role field.
            <PersonTile key={p.name} person={p} label={p.role} />
          ))}
        </Group>
      </Section>

      <Section id="steering" n={4} heading={steering.title} count={steering.people.length}>
        <Group className={grid.tiles}>
          {steering.people.map((p) => (
            <PersonTile key={p.name} person={p} />
          ))}
        </Group>
      </Section>

      <Section id="organising" n={5} heading="Organising Committee" count={organising.people.length}>
        {heads.length ? (
          <Group className={grid.tiles}>
            {heads.map((p) => (
              <PersonTile key={p.name} person={p} label={p.role} />
            ))}
          </Group>
        ) : null}
        {teams.map(([role, people]) => {
          const label = roleHeadings[role] ?? plural(role, people.length);
          const roster = people.length > 8;
          return (
            <Group key={role} label={label} count={people.length} className={roster ? grid.roster : grid.team}>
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
