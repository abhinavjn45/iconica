import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Aftermovie from "@/components/Aftermovie";
import { btn } from "@/components/blocks";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { aftermovie2026, photos2026 } from "@/content/gallery";
import { conference } from "@/content/site";
import { cn } from "@/lib/utils";
import { abs, jsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "ICONICA 2026 Gallery",
  description: "Photographs and the aftermovie of ICONICA 2026, the first edition of the conference at CHRIST (Deemed to be University), Bengaluru.",
  path: "/iconica-2026/",
});

/** The previous edition in pictures: a dark, full-width page led by the aftermovie, then the photo wall. */
export default function Gallery2026() {
  return (
    <div className="bg-deep text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "ICONICA 2026 Gallery",
          url: abs("/iconica-2026/"),
        })}
      />

      {/* Opening: the title over the campus photograph, running into the aftermovie. */}
      <section className="relative overflow-hidden">
        <div className="kenburns absolute inset-0 bg-[url(/images/campus.jpg)] bg-cover bg-[position:center_40%] opacity-30" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,48,0.55),var(--color-deep)_78%)]" aria-hidden="true" />
        <div className="wrap relative pt-[clamp(48px,7vw,104px)] pb-[clamp(40px,5vw,72px)]">
          <p className="rise flex items-center gap-3 text-[0.72rem] tracking-[0.24em] text-gold uppercase">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            Past editions
          </p>
          <h1 className="rise mt-5 font-heading text-[clamp(2.8rem,7vw,6rem)] leading-[0.98] tracking-[-0.03em] [--d:120ms]">
            ICONICA 2026
            <span className="block text-white/55">in pictures</span>
          </h1>
          <p className="rise mt-6 max-w-[36em] text-[1.05rem] text-white/75 [--d:240ms]">
            Moments from the first edition of ICONICA: the talks, the sessions and the people who gathered at CHRIST
            (Deemed to be University), Bengaluru.
          </p>
          <div className="rise mt-[clamp(36px,5vw,64px)] [--d:360ms]">
            <Aftermovie id={aftermovie2026} title="ICONICA 2026, the aftermovie" />
          </div>
        </div>
      </section>

      {/* The photo wall, edge to edge. */}
      <section aria-labelledby="photos" className="pb-[clamp(56px,7vw,104px)]">
        <div className="wrap mb-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-[clamp(32px,4vw,56px)]">
          <h2 id="photos" className="font-heading text-[clamp(1.8rem,3.2vw,2.6rem)] leading-tight">
            Photographs
          </h2>
          {photos2026.length ? (
            <p className="text-[0.85rem] text-white/60">{photos2026.length} photographs · select one to view it full screen</p>
          ) : null}
        </div>
        <Reveal className="px-[clamp(8px,1.6vw,24px)]">
          <Gallery photos={photos2026} />
        </Reveal>
      </section>

      {/* Closing: the proceedings, and on to this year. */}
      <section className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-[clamp(40px,5vw,72px)]">
          <div className="max-w-[34em]">
            <p className="font-heading text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight">Be part of the next chapter.</p>
            <p className="mt-2 text-white/65">
              ICONICA 2027 takes place on {conference.dates}. Papers from 2026 are in the{" "}
              <a href={conference.proceedings2026} target="_blank" rel="noopener" className="text-gold hover:text-white">
                proceedings on IEEE Xplore
                <ArrowUpRight aria-hidden="true" className="ml-0.5 inline size-3.5" />
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className={cn(btn.primary, "h-12 px-7")} href="/call-for-papers/">
              Submit a paper <ArrowRight aria-hidden="true" />
            </Link>
            <Link className={cn(btn.light, "h-12 px-7")} href="/about/">
              About ICONICA 2027
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
