import Link from "next/link";
import type { ReactNode } from "react";
import { conference, sectionNames, sections, type SectionKey } from "@/content/site";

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

/** Inner page frame: title banner, tabs for the sibling pages, then the content beside a short facts column. */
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
  return (
    <>
      <div className="banner">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> {sectionNames[section]}
          </p>
          <Title as="h1" a={a} b={b} />
          {intro ? <p className="banner-intro">{intro}</p> : null}
        </div>
        <nav className="tabs" aria-label={sectionNames[section]}>
          <ul className="wrap">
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
      <div className={wide ? "wrap page page-wide" : "wrap page"}>
        <div className="content">{children}</div>
        {wide ? null : (
        <aside className="side" aria-label="Conference details">
            <dl>
              <dt>Dates</dt>
              <dd>{conference.dates}</dd>
              <dt>Venue</dt>
              <dd>{conference.venue}</dd>
              <dt>Full papers due</dt>
              <dd>31 May 2027</dd>
              <dt>Contact</dt>
              <dd>
                <a href={`mailto:${conference.email}`}>{conference.email}</a>
              </dd>
            </dl>
            <Link className="btn btn-primary" href="/call-for-papers/">
              Call for Papers
            </Link>
          </aside>
        )}
      </div>
    </>
  );
}

export function Note({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <p className="note">
      {title ? <strong>{title}: </strong> : null}
      {children}
    </p>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
