"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { derive, type Content, type Site } from "@/content/derive";
import { sheetId, snapshot } from "@/content/site";
import { readSheet } from "@/lib/sheet.mjs";

// Keeps every page in step with the ICONICA Google Sheet while it is open, as on the SAINTS site.
//
// A page first shows what it was built with, so it never waits for Google. Once it is running, it shows
// the newest copy this browser already has, then reads the sheet: at once, every POLL_MS while the page
// is visible, and when the visitor comes back to it. Parts of the page change only when their data did.
// If Google cannot be reached (offline, slow, refusing), the copy on screen stays and reads slow down.

const POLL_MS = 60_000; // while the page is visible
const MIN_GAP = 10_000; // never read more often than this, however often the page regains focus
const MAX_POLL = 300_000; // the slowest it gets while Google keeps failing
const TIMEOUT = 8_000; // give up on a read after this long
const STORE = "iconica-content-v1";

const built = derive(snapshot);
const LiveSite = createContext<Site>(built);

/** The site's content: as built, then as the sheet holds it now. */
export const useSite = () => useContext(LiveSite);

export default function LiveContent({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(snapshot);
  const current = useRef(JSON.stringify(snapshot));

  useEffect(() => {
    // Only redraw when something changed.
    const apply = (next: Content) => {
      const json = JSON.stringify(next);
      if (json === current.current) return;
      current.current = json;
      setContent(next);
    };

    try {
      const saved = localStorage.getItem(STORE);
      if (saved) apply(JSON.parse(saved));
    } catch {
      // A missing or broken saved copy is not a problem: the built content stays.
    }
    if (!sheetId) return;

    let last = 0;
    let delay = POLL_MS;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let busy = false;

    const read = async () => {
      if (busy || document.hidden || Date.now() - last < MIN_GAP) return;
      busy = true;
      last = Date.now();
      try {
        const next = await readSheet(sheetId, { signal: AbortSignal.timeout(TIMEOUT) });
        apply(next);
        localStorage.setItem(STORE, JSON.stringify(next));
        delay = POLL_MS;
      } catch {
        delay = Math.min(delay * 2, MAX_POLL);
      } finally {
        busy = false;
      }
    };
    const loop = async () => {
      await read();
      timer = setTimeout(loop, delay);
    };
    const wake = () => {
      if (!document.hidden) void read();
    };

    void loop();
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
    };
  }, []);

  const site = useMemo(() => (content === snapshot ? built : derive(content)), [content]);
  return <LiveSite.Provider value={site}>{children}</LiveSite.Provider>;
}
