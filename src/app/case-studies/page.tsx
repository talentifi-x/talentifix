import type { Metadata } from "next";
import { Breadcrumbs } from "@components/seo/Breadcrumbs";
import { JsonLd } from "@components/seo/JsonLd";
import { CaseStudyCta } from "@components/caseStudies/CaseStudyCta";
import { CaseStudyTiles } from "@components/caseStudies/CaseStudyTiles";
import { CASE_STUDIES, caseStudyPath } from "@data/caseStudies";
import { absoluteUrl, buildTitle, jsonLdGraph, pageMetadata, pageShareImage, webPageNode } from "@lib/seo";

const PATH = "/case-studies";
const NAME = "Client case studies: bulk and volume hiring";

export const metadata: Metadata = pageMetadata({
  title: buildTitle("Client Case Studies: Bulk Hiring in India", NAME),
  description:
    "How TalentiFi-X delivered bulk and high-volume hiring for fintech, financial services and banking clients: the challenge, our approach and the impact.",
  path: PATH,
  image: pageShareImage(PATH, NAME),
});

export default function CaseStudiesPage() {
  return (
    <div className="w-full bg-white">
      <JsonLd
        data={jsonLdGraph({
          ...webPageNode(PATH, NAME, "CollectionPage"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: CASE_STUDIES.map((study, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: study.name,
              url: absoluteUrl(caseStudyPath(study)),
            })),
          },
        })}
      />

      <section
        className="w-full px-site pb-12 pt-3 lg:pb-16"
        style={{
          backgroundImage:
            "radial-gradient(48rem 26rem at 88% -8%, rgba(0, 221, 226, 0.14), transparent 70%), radial-gradient(42rem 24rem at 0% 0%, rgba(0, 0, 255, 0.06), transparent 70%)",
        }}
      >
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Case studies", href: PATH }]} className="mb-3" />
          <div className="max-w-4xl">
            <span className="inline-block rounded-full border border-primary/25 bg-white/70 px-3.5 py-1.5 font-notch text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Client results
            </span>
            <h1 className="mt-4 font-notch text-[38px] font-bold leading-[1.05] text-dark sm:text-[52px] lg:text-[64px]">
              Case <span className="text-primary">studies</span>
              <span className="text-secondary">.</span>
            </h1>
            <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-pretty text-dark/70 sm:text-[19px]">
              How we delivered high-volume and short-notice hiring for clients in fintech, financial services and banking.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Case studies" className="w-full bg-grey-accent/60 px-site py-16 lg:py-24">
        <div className="mx-auto max-w-site">
          <CaseStudyTiles studies={CASE_STUDIES} />
        </div>
      </section>

      <CaseStudyCta secondary={{ href: "/solutions", label: "All staffing solutions" }} />
    </div>
  );
}
