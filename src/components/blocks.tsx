import { CalendarDays, FileText, Info, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { conference, sectionNames, sections, type SectionKey } from "@/content/site";
import { cn } from "@/lib/utils";

const btnBase = "h-10 px-4 text-[0.93rem] no-underline max-sm:flex-1";
/** Button looks for links. Use as `className={btn.primary}`. */
export const btn = {
  primary: cn(buttonVariants(), btnBase, "text-primary-foreground"),
  dark: cn(buttonVariants(), btnBase, "bg-[#0e1d3a] text-white hover:bg-[#0e1d3a]/85"),
  line: cn(buttonVariants({ variant: "outline" }), btnBase, "bg-card text-foreground"),
};

/** Section heading. `a` and `b` are joined; they are separate only so that callers can keep natural phrasing. */
export function Title({ a, b, as: Tag = "h2" }: { a?: string; b: string; as?: "h1" | "h2" | "h3" }) {
  return (
    <Tag className={Tag === "h3" ? "title title-sm" : Tag === "h1" ? "title title-lg" : "title"}>
      {a ? `${a} ${b}` : b}
    </Tag>
  );
}

/** Small mono label that sits above a heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 py-3 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-primary">
      {icon}
      <div className="min-w-0">
        <dt className="font-mono text-[0.66rem] font-medium tracking-[0.09em] text-muted-foreground uppercase">{label}</dt>
        <dd className="mt-0.5 text-sm leading-snug break-words">{children}</dd>
      </div>
    </div>
  );
}

/** Inner page frame: title banner, tabs for the sibling pages, then the content beside a short facts card. */
export function Page({
  a,
  b,
  intro,
  section,
  path,
  wide,
  children,
}: {
  a?: string;
  b: string;
  intro?: string;
  section: SectionKey;
  path: string;
  /** Use the full width and leave out the facts column. */
  wide?: boolean;
  children: ReactNode;
}) {
  const title = a ? `${a} ${b}` : b;
  return (
    <>
      <div className="banner">
        <div className="wrap">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{sectionNames[section]}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Title as="h1" a={a} b={b} />
          {intro ? <p className="banner-intro">{intro}</p> : null}
          <nav className="tabs" aria-label={sectionNames[section]}>
            <ul>
              {sections[section]
                .filter((l) => !l.external)
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={l.href === path ? "page" : undefined}>
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className={wide ? "wrap page page-wide" : "wrap page"}>
        <div className="content">{children}</div>
        {wide ? null : (
          <aside className="side" aria-label="Conference details">
            <Card className="gap-0 py-2 shadow-xs">
              <CardContent>
                <dl className="divide-y">
                  <Fact icon={<CalendarDays aria-hidden="true" />} label="Dates">
                    {conference.dates}
                  </Fact>
                  <Fact icon={<MapPin aria-hidden="true" />} label="Venue">
                    {conference.venue}
                  </Fact>
                  <Fact icon={<FileText aria-hidden="true" />} label="Full papers due">
                    31 May 2027
                  </Fact>
                  <Fact icon={<Mail aria-hidden="true" />} label="Contact">
                    <a href={`mailto:${conference.email}`}>{conference.email}</a>
                  </Fact>
                </dl>
                <Link className={cn(btn.primary, "mt-2 mb-2 flex w-full")} href="/call-for-papers/">
                  Call for Papers
                </Link>
              </CardContent>
            </Card>
          </aside>
        )}
      </div>
    </>
  );
}

export function Note({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Alert className="note border-primary/25 bg-accent/60">
      <Info aria-hidden="true" className="text-primary" />
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      <AlertDescription className="text-[0.95rem] text-foreground/85">{children}</AlertDescription>
    </Alert>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
