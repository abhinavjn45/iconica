"use client";

import { CalendarDays, FileText, Landmark, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { useSite } from "@/components/LiveContent";
import OrgLinks, { QuietLink } from "@/components/OrgLinks";

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 py-3 [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-amber">
      {icon}
      <div className="min-w-0">
        <dt className="font-mono text-[0.66rem] font-medium tracking-[0.09em] text-muted-foreground uppercase">{label}</dt>
        <dd className="mt-0.5 text-sm leading-snug break-words">{children}</dd>
      </div>
    </div>
  );
}

/** The short facts card beside inner pages, kept up to date from the sheet. */
export default function FactsList() {
  const { conference, dateOf } = useSite();
  return (
    <dl className="divide-y">
      <Fact icon={<CalendarDays aria-hidden="true" />} label="Dates">
        {conference.dates}
      </Fact>
      <Fact icon={<MapPin aria-hidden="true" />} label="Venue">
        <QuietLink href={conference.map}>{conference.venue}</QuietLink>
      </Fact>
      <Fact icon={<Landmark aria-hidden="true" />} label="Organised by">
        <OrgLinks text={conference.organisers} quiet />
      </Fact>
      <Fact icon={<FileText aria-hidden="true" />} label="Full papers due">
        {dateOf("submission")?.date ?? "To be announced"}
      </Fact>
      <Fact icon={<Mail aria-hidden="true" />} label="Contact">
        <a href={`mailto:${conference.email}`}>{conference.email}</a>
      </Fact>
    </dl>
  );
}
