import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";
import { Page } from "@/components/blocks";
import { committees, type Person } from "@/content/committee";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Organising Committee",
  description:
    "Patrons, conference chairs, technical programme committee, steering committee and organising team of ICONICA 2027.",
  path: "/committee/",
});

// Headings for the roles as the source names them.
const roleHeadings: Record<string, string> = {
  Patron: "Patrons",
  "General Chair": "General Chairs",
  "Conference Chair": "Conference Chairs",
  "Program Chair": "Program Chairs",
  Publication: "Publication Chairs",
  "Track Chair": "Track Chairs",
  Publicity: "Publicity Chairs",
  "Committee Member": "Committee Members",
};

/** People under one role: a small gold heading on a rule, then the people in columns. */
function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10! first:mt-0!">
      <Reveal>
        <h2 className="border-b pb-2.5 eyebrow text-brass">{title}</h2>
        <ul className="mt-5 grid grid-cols-3 gap-x-7 gap-y-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1 [&>li]:transition-transform [&>li]:duration-300 [&>li]:hover:translate-x-1">{children}</ul>
      </Reveal>
    </section>
  );
}

/** Split a list of people by role, keeping the order in which roles first appear. */
function byRole(people: Person[]) {
  const groups = new Map<string, Person[]>();
  for (const p of people) groups.set(p.role, [...(groups.get(p.role) ?? []), p]);
  return [...groups.entries()];
}

export default function CommitteePage() {
  const [patrons, leadership, tpc, steering, organising] = committees;

  return (
    <Page
      a="Organising"
      b="Committee"
      section="about"
      path="/committee/"
      wide
      intro="The people and teams bringing together researchers, practitioners and innovators for the Second International Conference on Next-Gen Intelligent Computing and Applications."
    >
      {[...byRole(patrons.people), ...byRole(leadership.people)].map(([role, people]) => (
        <Group key={role} title={roleHeadings[role] ?? role}>
          {people.map((p) => (
            <Portrait key={p.name} person={p} />
          ))}
        </Group>
      ))}

      <Group title="Technical Programme Committee">
        {tpc.people.map((p) => (
          // The source lists each chair's country in the role field.
          <Portrait key={p.name} person={p} detail={[p.org, p.role].filter(Boolean).join(", ")} />
        ))}
      </Group>

      <Group title={steering.title}>
        {steering.people.map((p) => (
          <Portrait key={p.name} person={p} />
        ))}
      </Group>

      {byRole(organising.people).map(([role, people]) => (
        <Group key={role} title={roleHeadings[role] ?? role}>
          {people.map((p) => (
            <Portrait key={p.name} person={p} size={people.length > 8 ? "sm" : "md"} />
          ))}
        </Group>
      ))}
    </Page>
  );
}
