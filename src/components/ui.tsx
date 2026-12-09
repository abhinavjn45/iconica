import Link from "next/link";
import type { ReactNode } from "react";
import { sections, type NavLink, type SectionKey } from "@/content/site";

/** Two-tone heading in the university's style: amber lead-in, blue remainder. */
export function Title({ a, b, as: Tag = "h2" }: { a?: string; b: string; as?: "h1" | "h2" | "h3" }) {
  return (
    <Tag className={Tag === "h3" ? "title title-sm" : Tag === "h1" ? "title title-lg" : "title"}>
      {a ? <span>{a} </span> : null}
      {b}
    </Tag>
  );
}

/** Hairline-ruled list of links with arrows, as used in the university's side menus. */
export function ArrowList({ links, current }: { links: NavLink[]; current?: string }) {
  return (
    <ul className="arrow-list">
      {links.map((l) => (
        <li key={l.href}>
          {l.external ? (
            <a href={l.href} target="_blank" rel="noopener">
              <span>{l.label}</span>
            </a>
          ) : (
            <Link href={l.href} aria-current={l.href === current ? "page" : undefined}>
              <span>{l.label}</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Inner page frame: pale banner with the page title, section menu on the left, content on the right. */
export function Page({
  a,
  b,
  intro,
  section,
  path,
  children,
}: {
  a?: string;
  b: string;
  intro?: string;
  section: SectionKey;
  path: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className="banner">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link> / {a ? `${a} ${b}` : b}
          </p>
          <Title as="h1" a={a} b={b} />
          {intro ? <p className="banner-intro">{intro}</p> : null}
        </div>
      </div>
      <div className="wrap page">
        <aside className="side" aria-label="In this section">
          <ArrowList links={sections[section]} current={path} />
          <div className="side-box">
            <strong>25–26 November 2027</strong>
            CHRIST (Deemed to be University), Bengaluru
            <a href="mailto:iconica@christuniversity.in">iconica@christuniversity.in</a>
          </div>
        </aside>
        <div className="content">{children}</div>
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
