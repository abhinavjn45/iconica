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

  // The organising committee is long, so it is listed by role as text rather than as portraits.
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
      <ul className="portraits">
        {patrons.people.map((p) => (
          <Portrait key={p.name} person={p} />
        ))}
      </ul>

      <Title a="Conference" b="Leadership" />
      <ul className="portraits">
        {leadership.people.map((p) => (
          <Portrait key={p.name} person={p} />
        ))}
      </ul>

      <Title a="Technical Programme" b="Committee Chairs" />
      <ul className="portraits portraits-sm">
        {tpc.people.map((p) => (
          // The source lists each chair's country in the role field.
          <Portrait key={p.name} person={{ ...p, org: `${p.org}, ${p.role}` }} label="" />
        ))}
      </ul>

      <Title a="Steering" b="Committee" />
      <ul className="portraits">
        {steering.people.map((p) => (
          <Portrait key={p.name} person={p} />
        ))}
      </ul>

      <Title a="Organising" b="Committee Chairs" />
      <p>Faculty of CHRIST (Deemed to be University), Bengaluru.</p>
      {[...byRole.entries()].map(([role, people]) => (
        <section key={role} style={{ marginTop: "1.6em" }}>
          <h3 className="sub" style={{ marginBottom: 8 }}>
            {roleHeadings[role] ?? role}
          </h3>
          <ul className="people">
            {people.map((p) => (
              <Portrait key={p.name} person={{ ...p, org: "" }} label="" compact />
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}
