import { Fragment, type ReactNode } from "react";

/** The university's pages for the bodies that organise the conference. */
export const orgPages: Record<string, string> = {
  "Centre for Artificial Intelligence": "https://christuniversity.in/center/C/Centre-for-Artificial-Intelligence",
  "Department of Computer Science": "https://christuniversity.in/departments/main-campus/school-of-sciences/computer-science",
  "School of Sciences": "https://christuniversity.in/schools/school-of-sciences",
};

const names = new RegExp(`(${Object.keys(orgPages).join("|")})`);

/**
 * A link that reads as plain text until it is pointed at: then it is underlined in gold, and like every
 * link that opens a new tab it shows a small arrow (globals.css). For links set among facts, where
 * underlines would be noise.
 */
export function QuietLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="text-inherit no-underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:underline"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * Text with each organising body linked to its page on the university's site, opening in a new tab.
 * Without `className` the links take the site's running-text link style; pass one for dark backgrounds,
 * or `quiet` for links that stay plain until pointed at (see QuietLink).
 */
export default function OrgLinks({ text, className, quiet }: { text: string; className?: string; quiet?: boolean }) {
  return text.split(names).map((part, i) =>
    !orgPages[part] ? (
      <Fragment key={i}>{part}</Fragment>
    ) : quiet ? (
      <QuietLink key={i} href={orgPages[part]}>
        {part}
      </QuietLink>
    ) : (
      <a key={i} href={orgPages[part]} target="_blank" rel="noopener" className={className}>
        {part}
      </a>
    ),
  );
}
