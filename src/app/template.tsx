import { ViewTransition, type ReactNode } from "react";

/**
 * A template mounts afresh on every navigation, so the page inside it leaves and arrives as a view
 * transition: the new page fades in over the old one (globals.css, "Page transitions").
 * Browsers without the View Transitions API simply swap the page.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {/* One box, so the whole page moves as one picture rather than one per section, which left gaps. */}
      <div>{children}</div>
    </ViewTransition>
  );
}
