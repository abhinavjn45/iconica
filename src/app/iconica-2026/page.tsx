import Aftermovie from "@/components/Aftermovie";
import { Ext, Page, Title } from "@/components/blocks";
import Gallery from "@/components/Gallery";
import { aftermovie2026, photos2026 } from "@/content/gallery";
import { conference } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "ICONICA 2026 Gallery",
  description: "Photographs and the aftermovie of ICONICA 2026, the first edition of the conference at CHRIST (Deemed to be University), Bengaluru.",
  path: "/iconica-2026/",
});

export default function Gallery2026() {
  return (
    <Page
      a="ICONICA 2026"
      b="Gallery"
      section="past"
      path="/iconica-2026/"
      wide
      intro="Moments from the first edition of ICONICA at CHRIST (Deemed to be University), Bengaluru."
    >
      <section>
        <Title b="Aftermovie" />
        <div className="mt-5 max-w-[960px]">
          <Aftermovie id={aftermovie2026} title="ICONICA 2026 aftermovie" />
        </div>
      </section>
      <section>
        <Title b="Photographs" />
        <div className="mt-5">
          <Gallery photos={photos2026} />
        </div>
      </section>
      <p>
        Papers presented at ICONICA 2026 are published in the{" "}
        <Ext href={conference.proceedings2026}>conference proceedings on IEEE Xplore</Ext>.
      </p>
    </Page>
  );
}
