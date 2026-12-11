import Link from "next/link";
import { Note, Page, Title, s } from "@/components/blocks";
import { media, speakers, tracks } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Activities at a Glance",
  description:
    "The research, dialogue and innovation activities envisioned for ICONICA 2027: technical tracks, keynotes, student engagement and recognition of excellence.",
  path: "/programme/",
});

export default function Programme() {
  return (
    <Page
      a="Activities"
      b="at a Glance"
      section="authors"
      path="/programme/"
      intro="The research, dialogue and innovation activities envisioned for the Second International Conference on Next-Gen Intelligent Computing and Applications."
    >
      <p>
        ICONICA 2027 aims to bring together researchers, academicians, students and industry professionals to exchange
        ideas and explore developments in next-generation intelligent computing. It is a forum for sharing research,
        building collaborations and connecting intelligent computing research with real-world applications.
      </p>
      <dl className={s.defs}>
        <div>
          <dt>Technical research tracks</dt>
          <dd>Research contributions spanning artificial intelligence, computational intelligence, analytics and related intelligent systems.</dd>
        </div>
        <div>
          <dt>Keynotes and invited talks</dt>
          <dd>Perspectives from invited experts on emerging research directions, practical challenges and future opportunities.</dd>
        </div>
        <div>
          <dt>Research dialogue</dt>
          <dd>Opportunities for academic exchange through technical sessions, panel discussions and focused conversations.</dd>
        </div>
        <div>
          <dt>Student and industry engagement</dt>
          <dd>Potential platforms for student research, project demonstrations and interaction with practitioners.</dd>
        </div>
      </dl>

      <Title a="Keynote and" b="Invited Speakers" />
      {/* Speakers come from the Speakers tab of the sheet; until there are any, the plans are described instead. */}
      {speakers.length ? (
        <ul className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-sm:grid-cols-1">
          {speakers.map((sp) => (
            <li key={sp.name} className="overflow-hidden rounded-xl border bg-card">
              {sp.photo ? (
                <img
                  src={media(sp.photo, "speakers", "c_fill,g_face,w_600,h_600,f_auto,q_auto")}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              ) : null}
              <div className="p-5">
                <p className="eyebrow text-brass">{sp.kind}</p>
                <p className="mt-2 font-heading text-[1.25rem] leading-tight">
                  {sp.url ? (
                    <a href={sp.url} target="_blank" rel="noopener" className="text-foreground no-underline hover:text-primary">
                      {sp.name}
                    </a>
                  ) : (
                    sp.name
                  )}
                </p>
                <p className="mt-1 text-[0.88rem] text-muted-foreground">{[sp.designation, sp.org].filter(Boolean).join(", ")}</p>
                {sp.talk ? <p className="mt-3 text-[0.92rem]">“{sp.talk}”</p> : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <>
        <h3 className={s.sub}>Plenary addresses</h3>
        <p>
          Plenary sessions are intended to provide a broad perspective on the direction of intelligent computing and its
          impact across research and practice.
        </p>
        <ul className={s.bullets}>
          <li>Emerging research in AI and intelligent systems</li>
          <li>New directions in computing and applications</li>
          <li>Responsible and trustworthy technology</li>
        </ul>
        <h3 className={s.sub}>Invited technical talks</h3>
        <p>
          Focused talks may explore specific challenges, methods and applications across the conference themes. Speaker
          names, profiles, talk titles and session details will be published when confirmed by the organising committee.
        </p>

        </>
      )}

      <Title a="Technical" b="Sessions" />
      <p>
        Potential areas of interest for technical sessions, aligned with the conference’s next-generation intelligent
        computing theme.
      </p>
      <ul className={s.tracks}>
        {tracks.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className={s.small}>
        These topics are adapted from the previous conference programme and are indicative only. Refer to the{" "}
        <Link href="/call-for-papers/">Call for Papers</Link> for the confirmed scope and track list.
      </p>

      <Title a="Student" b="Engagement" />
      <p>
        The conference may include dedicated opportunities for students and early-career researchers to present their
        work, receive feedback and connect with the wider research community.
      </p>
      <dl className={s.defs}>
        <div>
          <dt>Doctoral Research Colloquium</dt>
          <dd>
            A forum for doctoral scholars to present ongoing research, discuss challenges and receive constructive
            feedback from experienced researchers. Research presentation, mentoring and academic exchange.
          </dd>
        </div>
        <div>
          <dt>Student Project Exhibition</dt>
          <dd>
            A possible platform for students to demonstrate prototypes, research-based solutions and applied
            intelligent systems. Project demonstrations, technical feedback and industry interaction.
          </dd>
        </div>
        <div>
          <dt>Hackathon / Datathon</dt>
          <dd>
            A potential challenge-based activity encouraging teams to apply computational methods to defined problems.
            Participation details and eligibility, if offered, will be announced separately.
          </dd>
        </div>
      </dl>

      <Title a="Recognition of" b="Excellence" />
      <p>
        Recognition categories from the previous edition are shown as indicative possibilities. Awards and eligibility
        for ICONICA 2027 will be confirmed by the organisers.
      </p>
      <ul className={s.bullets}>
        <li>Best Paper</li>
        <li>Best Student Paper</li>
        <li>Best Poster</li>
        <li>Best Project</li>
        <li>Hackathon Recognition</li>
      </ul>

      <Note title="Programme updates">
        Speaker announcements, detailed schedules, student activity calls and award information will be added once
        formally confirmed.
      </Note>
    </Page>
  );
}
