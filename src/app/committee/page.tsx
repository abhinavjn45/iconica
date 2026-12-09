import type { Metadata } from "next";
import Portrait from "@/components/Portrait";
import type { ReactNode } from "react";
import { Page } from "@/components/ui";
import { committees, type Person } from "@/content/committee";

export const metadata: Metadata = {
  title: "Organising Committee",
  description:
    "Patrons, conference chairs, technical programme committee, steering committee and organising team of ICONICA 2027.",
};

const roleHeadings: Record<string, string> = {
  "Program Chair": "Program Chairs",
  Publication: "Publication Chairs",
  "Track Chair": "Track Chairs",
  Publicity: "Publicity Chairs",
  "Committee Member": "Committee Members",
};

/** One committee: its name and size in the left margin, its people on the right. */
function Group({ title, count, note, children }: { title: string; count: number; note?: string; children: ReactNode }) {
  return (
    <section className="cm">
      <header className="cm-head">
        <h2 className="title">{title}</h2>
        <p className="cm-count">{count} members</p>
        {note ? <p className="pf-note">{note}</p> : null}
      </header>
      <div className="cm-body">{children}</div>
    </section>
  );
}

export default function CommitteePage() {
  const [patrons, leadership, tpc, steering, organising] = committees;

  // The organising committee is long, so it is set as a compact roster of small portraits under each role.
  const byRole = new Map<string, Person[]>();
  for (const p of organising.people) byRole.set(p.role, [...(byRole.get(p.role) ?? []), p]);

  return (
    <Page
      a="Organising"
      b="Committee"
      section="about"
      path="/committee/"
      wide
      intro="The people and teams bringing together researchers, practitioners and innovators for the Second International Conference on Next-Gen Intelligent Computing and Applications."
    >
      <Group title="Chief Patron and Patrons" count={patrons.people.length}>
        <ul className="pf-grid">
          {patrons.people.map((p) => (
            <Portrait key={p.name} person={p} />
          ))}
        </ul>
      </Group>

      <Group title="Conference Leadership" count={leadership.people.length}>
        <ul className="pf-grid">
          {leadership.people.map((p) => (
            <Portrait key={p.name} person={p} />
          ))}
        </ul>
      </Group>

      <Group title="Technical Programme Committee Chairs" count={tpc.people.length}>
        <ul className="pf-ledger">
          {tpc.people.map((p) => (
            // The source lists each chair's country in the role field.
            <Portrait key={p.name} person={p} variant="entry" />
          ))}
        </ul>
      </Group>

      <Group title="Steering Committee" count={steering.people.length}>
        <ul className="pf-ledger">
          {steering.people.map((p) => (
            <Portrait key={p.name} person={p} variant="entry" />
          ))}
        </ul>
      </Group>

      <Group
        title="Organising Committee Chairs"
        count={organising.people.length}
        note="Faculty of CHRIST (Deemed to be University), Bengaluru."
      >
        <div className="pf-roster">
          {[...byRole.entries()].map(([role, people]) => (
            <section key={role} className="pf-group">
              <h3>
                {roleHeadings[role] ?? role} <span>{people.length}</span>
              </h3>
              <ul className="pf-members">
                {people.map((p) => (
                  <Portrait key={p.name} person={{ ...p, org: "" }} label="" variant="member" />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Group>
    </Page>
  );
}
