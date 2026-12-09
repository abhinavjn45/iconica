import type { Metadata } from "next";
import Portrait from "@/components/Portrait";
import { Page, Title } from "@/components/ui";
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
      intro="The people and teams bringing together researchers, practitioners and innovators for the Second International Conference on Next-Gen Intelligent Computing and Applications."
    >
      <Title a="Chief Patron and" b="Patrons" />
      <ul className="pf-grid">
        {patrons.people.map((p) => (
          <Portrait key={p.name} person={p} variant={p.role === "Chief Patron" ? "lead" : "card"} />
        ))}
      </ul>

      <Title a="Conference" b="Leadership" />
      <ul className="pf-grid">
        {leadership.people.map((p) => (
          <Portrait key={p.name} person={p} />
        ))}
      </ul>

      <Title a="Technical Programme" b="Committee Chairs" />
      <ul className="pf-ledger">
        {tpc.people.map((p) => (
          // The source lists each chair's country in the role field.
          <Portrait key={p.name} person={p} variant="entry" />
        ))}
      </ul>

      <Title a="Steering" b="Committee" />
      <ul className="pf-ledger">
        {steering.people.map((p) => (
          <Portrait key={p.name} person={p} variant="entry" />
        ))}
      </ul>

      <Title a="Organising" b="Committee Chairs" />
      <p className="pf-note">Faculty of CHRIST (Deemed to be University), Bengaluru.</p>
      <div className="pf-roster">
        {[...byRole.entries()].map(([role, people]) => (
          <section key={role} className="pf-group">
            <h3>{roleHeadings[role] ?? role}</h3>
            <ul className="pf-members">
              {people.map((p) => (
                <Portrait key={p.name} person={{ ...p, org: "" }} label="" variant="member" />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
