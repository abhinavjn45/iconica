import Portrait from "@/components/Portrait";
import type { ReactNode } from "react";
import { Page } from "@/components/blocks";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { committees, type Person } from "@/content/committee";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Organising Committee",
  description:
    "Patrons, conference chairs, technical programme committee, steering committee and organising team of ICONICA 2027.",
  path: "/committee/",
});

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
    <section className="mt-0! grid gap-x-[clamp(32px,5vw,72px)] gap-y-5 border-t py-9 first:border-t-0 first:pt-0 last:pb-0 min-[1001px]:grid-cols-[250px_minmax(0,1fr)]">
      <header className="self-start min-[1001px]:sticky min-[1001px]:top-[100px]">
        <h2 className="font-heading text-[1.55rem] leading-[1.18] font-medium tracking-[-0.012em] text-balance">{title}</h2>
        <Badge variant="outline" className="mt-3 font-mono text-[0.66rem] tracking-[0.06em] uppercase">{count} members</Badge>
        {note ? <p className="mt-3 text-[0.9rem] leading-normal text-muted-foreground">{note}</p> : null}
      </header>
      <div>{children}</div>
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
        <ul className="grid grid-cols-5 gap-4 max-[1180px]:grid-cols-4 max-[860px]:grid-cols-3 max-[560px]:grid-cols-2 max-[560px]:gap-3">
          {patrons.people.map((p) => (
            <Portrait key={p.name} person={p} />
          ))}
        </ul>
      </Group>

      <Group title="Conference Leadership" count={leadership.people.length}>
        <ul className="grid grid-cols-5 gap-4 max-[1180px]:grid-cols-4 max-[860px]:grid-cols-3 max-[560px]:grid-cols-2 max-[560px]:gap-3">
          {leadership.people.map((p) => (
            <Portrait key={p.name} person={p} />
          ))}
        </ul>
      </Group>

      <Group title="Technical Programme Committee Chairs" count={tpc.people.length}>
        <ul className="grid grid-cols-3 gap-3 max-[1000px]:grid-cols-2 max-[620px]:grid-cols-1">
          {tpc.people.map((p) => (
            // The source lists each chair's country in the role field.
            <Portrait key={p.name} person={p} variant="entry" />
          ))}
        </ul>
      </Group>

      <Group title="Steering Committee" count={steering.people.length}>
        <ul className="grid grid-cols-3 gap-3 max-[1000px]:grid-cols-2 max-[620px]:grid-cols-1">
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
        <div className="grid gap-4">
          {[...byRole.entries()].map(([role, people]) => (
            <Card key={role} className="gap-3 shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <h3>{roleHeadings[role] ?? role}</h3>
                  <Badge variant="secondary">{people.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-2">
                <ul className="grid grid-cols-3 gap-x-2 gap-y-0.5 max-[1000px]:grid-cols-2 max-[520px]:grid-cols-1">
                  {people.map((p) => (
                    <Portrait key={p.name} person={{ ...p, org: "" }} label="" variant="member" />
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Group>
    </Page>
  );
}
