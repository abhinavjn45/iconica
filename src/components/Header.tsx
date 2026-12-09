"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { conference, mainNav, type NavLink } from "@/content/site";

function Item({ link, current }: { link: NavLink; current: boolean }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener">
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} aria-current={current ? "page" : undefined}>
      {link.label}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname() || "/";
  const here = pathname.endsWith("/") ? pathname : pathname + "/";
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="strip">
        <div className="wrap">
          <span>
            25–26 November 2027 <i>·</i> Bengaluru, India <i className="strip-extra">·</i>{" "}
            <span className="strip-extra">Technically co-sponsored by IEEE</span>
          </span>
          <Link href="/important-dates/">Full papers due 31 May 2027 →</Link>
        </div>
      </div>

      <div className="masthead">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="ICONICA 2027 home">
            <img src="/images/christ-logo.png" alt="CHRIST (Deemed to be University)" width={177} height={56} />
            <span className="brand-name">
              <b>
                ICONICA <span>2027</span>
              </b>
              <small>Intelligent Computing and Applications</small>
            </span>
          </Link>

          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>

          <nav id="main-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
            <ul>
              {mainNav.map((entry) =>
                "items" in entry ? (
                  <li key={entry.label} className="has-menu">
                    <span
                      className={entry.items.some((i) => i.href === here) ? "nav-top is-current" : "nav-top"}
                      tabIndex={0}
                    >
                      {entry.label}
                    </span>
                    <ul className="submenu">
                      {entry.items.map((i) => (
                        <li key={i.href}>
                          <Item link={i} current={i.href === here} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={entry.label}>
                    <Link
                      href={entry.href}
                      className={entry.href === here ? "nav-top is-current" : "nav-top"}
                      aria-current={entry.href === here ? "page" : undefined}
                    >
                      {entry.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
            <Link href="/call-for-papers/" className="btn btn-primary">
              Submit Paper
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
