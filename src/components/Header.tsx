"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { mainNav, type NavLink } from "@/content/site";

// Must match the breakpoint in globals.css where the nav collapses behind the Menu button.
const DESKTOP = "(min-width: 1181px)";
const isDesktop = () => window.matchMedia(DESKTOP).matches;

function Item({ link, current, onPick }: { link: NavLink; current: boolean; onPick: () => void }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener" onClick={onPick}>
        {link.label}
        <span className="ext" aria-hidden="true">
          ↗
        </span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={link.href} aria-current={current ? "page" : undefined} onClick={onPick}>
      {link.label}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname() || "/";
  const here = pathname.endsWith("/") ? pathname : pathname + "/";
  const [open, setOpen] = useState(false); // the collapsed (phone/tablet) nav
  const [menu, setMenu] = useState<string | null>(null); // the dropdown that is open, by label
  const navRef = useRef<HTMLElement>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);
  const focusFirst = useRef<string | null>(null);

  // Close everything after navigating.
  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  // Close an open dropdown on a click outside the nav.
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [menu]);

  // Move focus into a dropdown that was opened from the keyboard with an arrow key.
  useEffect(() => {
    if (menu && focusFirst.current === menu) {
      navRef.current?.querySelector<HTMLAnchorElement>(`[data-menu="${CSS.escape(menu)}"] .submenu a`)?.focus();
    }
    focusFirst.current = null;
  }, [menu]);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  const close = () => {
    setMenu(null);
    setOpen(false);
  };

  // A mouse on a desktop layout opens menus on hover; touch and the collapsed layout use the button only.
  const onEnter = (label: string) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !isDesktop()) return;
    window.clearTimeout(leaveTimer.current);
    if (menu !== label) {
      hoverOpenedAt.current = Date.now();
      setMenu(label);
    }
  };
  const onLeave = (label: string) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !isDesktop()) return;
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setMenu((m) => (m === label ? null : m)), 180);
  };

  const toggle = (label: string) => {
    // A click that lands just after hover opened the menu should not immediately close it again.
    if (menu === label && Date.now() - hoverOpenedAt.current > 400) setMenu(null);
    else setMenu(label);
  };

  const onKey = (label: string) => (e: KeyboardEvent<HTMLLIElement>) => {
    const li = e.currentTarget;
    const links = [...li.querySelectorAll<HTMLAnchorElement>(".submenu a")];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    const button = li.querySelector<HTMLButtonElement>("button");
    if (e.key === "Escape" && menu === label) {
      e.preventDefault();
      setMenu(null);
      button?.focus();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (menu !== label) {
        focusFirst.current = label;
        setMenu(label);
      } else if (i === -1) {
        links[e.key === "ArrowDown" ? 0 : links.length - 1]?.focus();
      } else {
        links[(i + (e.key === "ArrowDown" ? 1 : links.length - 1)) % links.length]?.focus();
      }
    } else if ((e.key === "Home" || e.key === "End") && i !== -1) {
      e.preventDefault();
      links[e.key === "Home" ? 0 : links.length - 1]?.focus();
    }
  };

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

          <nav
            id="main-nav"
            ref={navRef}
            className={open ? "nav is-open" : "nav"}
            aria-label="Main"
            onKeyDown={(e) => {
              if (e.key === "Escape" && !menu && open) {
                setOpen(false);
                document.querySelector<HTMLButtonElement>(".menu-button")?.focus();
              }
            }}
          >
            <ul>
              {mainNav.map((entry) => {
                if (!("items" in entry)) {
                  return (
                    <li key={entry.label}>
                      <Link
                        href={entry.href}
                        className={entry.href === here ? "nav-top is-current" : "nav-top"}
                        aria-current={entry.href === here ? "page" : undefined}
                        onClick={close}
                      >
                        {entry.label}
                      </Link>
                    </li>
                  );
                }
                const isOpen = menu === entry.label;
                const id = `menu-${entry.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
                return (
                  <li
                    key={entry.label}
                    className={isOpen ? "has-menu is-open" : "has-menu"}
                    data-menu={entry.label}
                    onPointerEnter={onEnter(entry.label)}
                    onPointerLeave={onLeave(entry.label)}
                    onKeyDown={onKey(entry.label)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setMenu((m) => (m === entry.label ? null : m));
                      }
                    }}
                  >
                    <button
                      type="button"
                      className={entry.items.some((i) => i.href === here) ? "nav-top is-current" : "nav-top"}
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => toggle(entry.label)}
                    >
                      {entry.label}
                    </button>
                    <ul className="submenu" id={id}>
                      {entry.items.map((i) => (
                        <li key={i.href}>
                          <Item link={i} current={i.href === here} onPick={close} />
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <Link href="/call-for-papers/" className="btn btn-primary" onClick={close}>
              Submit Paper
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
