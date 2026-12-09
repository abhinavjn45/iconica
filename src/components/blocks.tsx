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
import { abs, jsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const btnBase = "h-10 px-4 text-[0.93rem] no-underline max-sm:flex-1";
/** Button looks for links. Use as `className={btn.primary}`. */
export const btn = {
  primary: cn(buttonVariants(), btnBase, "text-primary-foreground"),
  dark: cn(buttonVariants(), btnBase, "bg-[#0e1d3a] text-white hover:bg-[#0e1d3a]/85"),
  line: cn(buttonVariants({ variant: "outline" }), btnBase, "bg-card text-foreground"),
};

const h2 = "font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.15] font-medium tracking-[-0.012em] text-balance";
/** Heading looks, for headings that are not written with <Title>. */
export const title = {
  h1: "font-heading text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-balance",
  h2,
  h3: "font-heading text-[1.35rem] leading-[1.2] font-medium",
};

/**
 * Looks for plain content markup, so that pages can stay simple HTML:
 * `<ul className={s.bullets}>`, `<dl className={s.defs}>` with one `<div>` per term, and so on.
 */
export const s = {
  sub: "text-[1.05rem] leading-snug font-semibold",
  small: "text-[0.9rem] text-muted-foreground",
  btns: "flex flex-wrap gap-3",
  more: "border-b border-current pb-0.5 font-medium text-primary no-underline after:content-['_→']",
  bullets: "list-[square] space-y-1.5 pl-[1.15em] marker:text-primary [&>li]:pl-1",
  /** Numbered steps, each in its own card. */
  steps:
    "space-y-3 [counter-reset:n] [&>li]:relative [&>li]:rounded-xl [&>li]:border [&>li]:bg-card [&>li]:py-5 [&>li]:pr-6 [&>li]:pl-[4.25rem] [&>li]:shadow-xs [&>li]:[counter-increment:n] [&>li]:before:absolute [&>li]:before:top-[18px] [&>li]:before:left-5 [&>li]:before:grid [&>li]:before:size-8 [&>li]:before:place-items-center [&>li]:before:rounded-full [&>li]:before:bg-accent [&>li]:before:font-mono [&>li]:before:text-[0.76rem] [&>li]:before:font-medium [&>li]:before:text-accent-foreground [&>li]:before:content-[counter(n,decimal-leading-zero)] [&>li>*+*]:mt-[0.6em] max-sm:[&>li]:pr-4 max-sm:[&>li]:pl-[3.75rem] max-sm:[&>li]:before:left-4",
  /** The research tracks as a numbered two-column list. */
  tracks:
    "grid max-w-none! grid-cols-2 gap-x-12 [counter-reset:t] max-sm:grid-cols-1 [&>li]:flex [&>li]:items-baseline [&>li]:gap-4 [&>li]:border-b [&>li]:py-3 [&>li]:font-medium [&>li]:[counter-increment:t] [&>li]:before:shrink-0 [&>li]:before:font-mono [&>li]:before:text-[0.72rem] [&>li]:before:tracking-[0.08em] [&>li]:before:text-primary [&>li]:before:content-['T'_counter(t,decimal-leading-zero)]",
  /** Term and description rows in a card. */
  defs: "divide-y rounded-xl border bg-card px-5 shadow-xs [&_dt]:font-semibold [&>div]:grid [&>div]:grid-cols-[210px_minmax(0,1fr)] [&>div]:gap-x-6 [&>div]:gap-y-1 [&>div]:py-3.5 max-sm:[&>div]:grid-cols-1",
  /** Wrapper for a plain <table>. Scrolls sideways on a phone unless the table also has `s.stack`. */
  tableWrap:
    "overflow-x-auto rounded-xl border bg-card shadow-xs [&_table]:w-full [&_table]:border-collapse max-sm:[&_table]:min-w-[540px] [&_td]:px-[18px] [&_td]:py-3.5 [&_td]:text-left [&_td]:align-top [&_th]:px-[18px] [&_th]:py-3.5 [&_th]:text-left [&_th]:align-top [&_tbody_th]:font-semibold [&_tbody_tr]:border-b [&_tbody_tr:last-child]:border-b-0 [&_thead]:border-b [&_thead_th]:bg-muted [&_thead_th]:py-2.5 [&_thead_th]:font-mono [&_thead_th]:text-[0.7rem] [&_thead_th]:font-medium [&_thead_th]:tracking-[0.09em] [&_thead_th]:text-muted-foreground [&_thead_th]:uppercase",
  /** On a phone, turn each table row into a stacked block instead of scrolling. */
  stack:
    "max-sm:block max-sm:min-w-0! max-sm:[&_tbody]:block max-sm:[&_td]:block max-sm:[&_td]:py-0! max-sm:[&_th]:block max-sm:[&_th]:py-0! max-sm:[&_thead]:hidden max-sm:[&_tr]:block max-sm:[&_tr]:py-3.5",
  date: "font-mono text-[0.92rem] whitespace-nowrap text-accent-foreground max-sm:my-1!",
  tba: "text-muted-foreground italic",
  photos: "grid max-w-none! grid-cols-3 gap-5 max-sm:grid-cols-1",
  photo: "[&_figcaption]:pt-2 [&_figcaption]:text-[0.86rem] [&_figcaption]:leading-normal [&_figcaption]:text-muted-foreground [&_img]:aspect-[3/2] [&_img]:w-full [&_img]:rounded-xl [&_img]:object-cover",
};

/** Section heading. `a` and `b` are joined; they are separate only so that callers can keep natural phrasing. */
export function Title({ a, b, as: Tag = "h2" }: { a?: string; b: string; as?: "h1" | "h2" | "h3" }) {
  return <Tag className={title[Tag]}>{a ? `${a} ${b}` : b}</Tag>;
}

/** Small mono label that sits above a heading. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mb-3 eyebrow text-brass", className)}>{children}</p>;
}

// Rhythm for flowing content: one gap between blocks, more before a heading, less after one.
const flow =
  "min-w-0 [&>*+*]:mt-[1.1em] [&>h2]:mt-[clamp(40px,3.4vw,48px)] [&>h2:first-child]:mt-0 [&>h2+*]:mt-3! [&>h3]:mt-[clamp(24px,2vw,28px)] [&>h3+*]:mt-2! [&>ol]:max-w-[44em] [&>p]:max-w-[44em] [&>ul]:max-w-[44em]";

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
      <div className="border-b">
        <div className="wrap pt-[clamp(28px,3.6vw,48px)] pb-5">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" className="no-underline">
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{sectionNames[section]}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{heading}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Title as="h1" a={a} b={b} />
          {intro ? <p className="mt-4 max-w-[42em] text-[1.1rem] text-muted-foreground">{intro}</p> : null}
          <nav className="mt-6 overflow-x-auto [scrollbar-width:none] print:hidden" aria-label={sectionNames[section]}>
            <ul className="inline-flex gap-0.5 rounded-xl bg-muted p-1">
              {sections[section]
                .filter((l) => !l.external)
                .map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={l.href === path ? "page" : undefined}
                      className="block rounded-lg px-3.5 py-2 text-[0.9rem] font-medium whitespace-nowrap text-muted-foreground no-underline hover:text-foreground aria-[current=page]:bg-card aria-[current=page]:text-foreground aria-[current=page]:shadow-sm"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
      <div
        className={cn(
          "wrap pt-[clamp(32px,3.4vw,48px)] pb-[clamp(48px,5vw,72px)]",
          !wide && "grid items-start gap-x-[clamp(32px,6vw,96px)] gap-y-12 min-[1001px]:grid-cols-[minmax(0,1fr)_260px]",
        )}
      >
        <div className={flow}>{children}</div>
        {wide ? null : (
          <aside className="sticky top-24 max-[1000px]:static print:hidden" aria-label="Conference details">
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
    <Alert className="max-w-[44em] border-primary/25 bg-accent/60">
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
