import { Fragment } from "react";

/** The university's pages for the bodies that organise the conference. */
export const orgPages: Record<string, string> = {
  "Centre for Artificial Intelligence": "https://christuniversity.in/center/C/Centre-for-Artificial-Intelligence",
  "Department of Computer Science": "https://christuniversity.in/departments/main-campus/school-of-sciences/computer-science",
  "School of Sciences": "https://christuniversity.in/schools/school-of-sciences",
};

const names = new RegExp(`(${Object.keys(orgPages).join("|")})`);

/**
 * Text with each organising body linked to its page on the university's site, opening in a new tab.
 * Without `className` the links take the site's running-text link style; pass one for dark backgrounds.
 */
export default function OrgLinks({ text, className }: { text: string; className?: string }) {
  return text.split(names).map((part, i) =>
    orgPages[part] ? (
      <a key={i} href={orgPages[part]} target="_blank" rel="noopener" className={className}>
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
