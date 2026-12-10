import { ViewTransition, type ReactNode } from "react";

/**
 * A template mounts afresh on every navigation, so the page inside it leaves and arrives as a view
 * transition: the old page fades and sinks away, the new one fades in (globals.css, "Page transitions").
 * Browsers without the View Transitions API simply swap the page.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
