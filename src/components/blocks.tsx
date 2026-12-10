import { CalendarDays, FileText, Info, Landmark, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import OrgLinks, { QuietLink } from "@/components/OrgLinks";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { conference, sectionNames, sections, type SectionKey } from "@/content/site";
import { abs, jsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const btnBase = "no-underline max-sm:grow";
/** Button looks for links, from the shadcn button variants. Use as `className={btn.primary}`. */
export const btn = {
  /** Gold: the main action. */
  primary: cn(buttonVariants({ variant: "gold", size: "cta" }), btnBase),
  /** Navy: a second action on a light background. */
  dark: cn(buttonVariants({ variant: "navy", size: "cta" }), btnBase),
  line: cn(buttonVariants({ variant: "line", size: "cta" }), btnBase),
  /** Outline for dark backgrounds. */
  light: cn(buttonVariants({ variant: "light", size: "cta" }), btnBase),
};

const h2 = "font-heading text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.1] font-normal tracking-[-0.02em] text-balance";
/** Heading looks, for headings that are not written with <Title>. */
export const title = {
  h1: "font-heading text-[clamp(2.3rem,4.6vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.025em] text-balance",
  h2,
  h3: "font-heading text-[1.4rem] leading-[1.2] font-medium tracking-[-0.01em]",
};

/** A text link with a gold underline and an arrow, for "read more" links. */
export const more =
  "inline-flex items-center gap-2 border-b-2 border-amber pb-0.5 text-[0.875rem] font-semibold text-primary no-underline transition-colors hover:border-deep hover:text-deep [&_svg]:size-3.5 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1";

/**
 * Looks for plain content markup, so that pages can stay simple HTML:
 * `<ul className={s.bullets}>`, `<dl className={s.defs}>` with one `<div>` per term, and so on.
 */
export const s = {
  sub: "text-[1.05rem] leading-snug font-semibold text-primary",
  small: "text-[0.9rem] text-muted-foreground",
  btns: "flex flex-wrap gap-3",
  more: "border-b border-current pb-0.5 font-medium text-primary no-underline after:content-['_→']",
  bullets: "list-[square] space-y-1.5 pl-[1.15em] marker:text-primary [&>li]:pl-1",
  /** Numbered steps, each in its own card. */
  steps:
    "space-y-3 [counter-reset:n] [&>li]:relative [&>li]:rounded-xl [&>li]:border [&>li]:bg-card [&>li]:py-5 [&>li]:pr-6 [&>li]:pl-[4.25rem] [&>li]:shadow-none [&>li]:transition-[transform,box-shadow,border-color] [&>li]:duration-300 hover:[&>li]:border-primary/30 [&>li]:hover:-translate-y-0.5 [&>li]:hover:shadow-[0_14px_28px_-20px_rgba(8,19,48,0.4)] [&>li]:[counter-increment:n] [&>li]:before:absolute [&>li]:before:top-[18px] [&>li]:before:left-5 [&>li]:before:grid [&>li]:before:size-8 [&>li]:before:place-items-center [&>li]:before:rounded-full [&>li]:before:bg-deep [&>li]:before:font-mono [&>li]:before:text-[0.76rem] [&>li]:before:font-medium [&>li]:before:text-white [&>li]:before:content-[counter(n,decimal-leading-zero)] [&>li>*+*]:mt-[0.6em] max-sm:[&>li]:pr-4 max-sm:[&>li]:pl-[3.75rem] max-sm:[&>li]:before:left-4",
  /** The research tracks as a numbered two-column list. */
  tracks:
    "grid max-w-none! grid-cols-2 gap-x-12 [counter-reset:t] max-sm:grid-cols-1 [&>li]:flex [&>li]:items-baseline [&>li]:gap-4 [&>li]:border-b [&>li]:py-3 [&>li]:font-medium [&>li]:[counter-increment:t] [&>li]:before:shrink-0 [&>li]:before:font-mono [&>li]:before:text-[0.72rem] [&>li]:before:tracking-[0.08em] [&>li]:before:text-primary [&>li]:before:content-['T'_counter(t,decimal-leading-zero)]",
  /** Term and description rows in a card. */
  defs: "divide-y rounded-xl border bg-card px-5 shadow-none [&_dt]:font-semibold [&>div]:grid [&>div]:grid-cols-[210px_minmax(0,1fr)] [&>div]:gap-x-6 [&>div]:gap-y-1 [&>div]:py-3.5 max-sm:[&>div]:grid-cols-1",
  date: "font-semibold whitespace-nowrap text-primary",
  tba: "text-muted-foreground italic",
  photos: "grid max-w-none! grid-cols-3 gap-5 max-sm:grid-cols-1",
  photo: "[&_figcaption]:pt-2 [&_figcaption]:text-[0.86rem] [&_figcaption]:leading-normal [&_figcaption]:text-muted-foreground [&_img]:aspect-[3/2] [&_img]:w-full [&_img]:rounded-xl [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 hover:[&_img]:scale-[1.03]",
};

/** Section heading. `a` and `b` are joined; they are separate only so that callers can keep natural phrasing. */
export function Title({ a, b, as: Tag = "h2" }: { a?: string; b: string; as?: "h1" | "h2" | "h3" }) {
  return <Tag className={title[Tag]}>{a ? `${a} ${b}` : b}</Tag>;
}

/** A table in a card: a caption-less data table with a row header in the first column. */
export function DataTable({ head, rows }: { head: string[]; rows: { key: string; cells: ReactNode[]; className?: string[] }[] }) {
  return (
    <Card className="gap-0 py-0 shadow-none">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {head.map((h) => (
              <TableHead key={h} scope="col">
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.key} className="hover:bg-accent/40">
              {r.cells.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-[18px] py-3.5 text-left align-top font-semibold">
                    {c}
                  </th>
                ) : (
                  <TableCell key={i} className={r.className?.[i]}>
                    {c}
                  </TableCell>
                ),
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

/** A short kicker above a heading, set in the heading serif's italic. `light` is for dark backgrounds. */
export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={cn("mb-2.5 font-heading text-[1.08rem] leading-snug italic", light ? "text-gold" : "text-brass", className)}>
      {children}
    </p>
  );
}

// Rhythm for flowing content: one gap between blocks, more before a heading, less after one.
const flow =
  "min-w-0 [&>*+*]:mt-[1.1em] [&>h2]:mt-[clamp(40px,3.4vw,48px)] [&>h2:first-child]:mt-0 [&>h2+*]:mt-3! [&>h3]:mt-[clamp(24px,2vw,28px)] [&>h3+*]:mt-2! [&>ol]:max-w-[44em] [&>p]:max-w-[44em] [&>ul]:max-w-[44em]";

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
  const heading = a ? `${a} ${b}` : b;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
            { "@type": "ListItem", position: 2, name: sectionNames[section], item: abs(sections[section][0].href) },
            { "@type": "ListItem", position: 3, name: heading, item: abs(path) },
          ],
        })}
      />
      {/* Banner: the campus photograph under a navy tint, with the page title. */}
      <div className="relative overflow-hidden border-b-[3px] border-amber bg-deep text-white">
        <div className="kenburns absolute inset-0 bg-[url(/images/campus.jpg)] bg-cover bg-[position:center_40%]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,19,48,0.94),rgba(8,19,48,0.8)_50%,rgba(8,19,48,0.55))]" aria-hidden="true" />
        {/* The key makes the entrance play again on each page. */}
        <div key={path} className="wrap relative py-[clamp(36px,5vw,64px)]">
          <Breadcrumb className="rise mb-5">
            <BreadcrumbList className="text-[0.8rem] text-white/65">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" className="text-white no-underline hover:text-gold">
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              {/* The section, unless this page is the section's first page. */}
              {sections[section][0].href !== path ? (
                <>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href={sections[section][0].href} className="text-white no-underline hover:text-gold">
                        {sectionNames[section]}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                </>
              ) : null}
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white/65">{heading}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className={cn(title.h1, "rise [--d:160ms]")}>{heading}</h1>
          {intro ? <p className="rise mt-4 max-w-[44em] text-[1.05rem] text-white/80 [--d:260ms]">{intro}</p> : null}
        </div>
      </div>
      {/* The other pages of this section. */}
      <nav className="overflow-x-auto border-b bg-paper [scrollbar-width:none] print:hidden" aria-label={sectionNames[section]}>
        <ul className="wrap flex gap-7">
          {sections[section]
            .filter((l) => !l.external)
            .map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={l.href === path ? "page" : undefined}
                  className="block border-b-2 border-transparent py-3.5 text-[0.875rem] font-medium whitespace-nowrap text-muted-foreground no-underline hover:text-foreground aria-[current=page]:border-amber aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
      <div
        className={cn(
          "wrap pt-[clamp(36px,4vw,56px)] pb-[clamp(56px,6vw,88px)]",
          !wide && "grid items-start gap-x-[clamp(32px,6vw,96px)] gap-y-12 min-[1001px]:grid-cols-[minmax(0,1fr)_270px]",
        )}
      >
        <div key={path} className={cn(flow, "rise [--d:320ms]")}>
          {children}
        </div>
        {wide ? null : (
          <aside className="rise sticky top-[76px] [--d:420ms] max-[1000px]:static print:hidden" aria-label="Conference details">
            <Card className="gap-0 border-t-[3px] border-t-navy py-2 shadow-none">
              <CardContent>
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
    <Alert className="max-w-[44em] border-l-[3px] border-primary/20 border-l-amber bg-accent/60">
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
