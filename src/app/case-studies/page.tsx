import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@components/seo/Breadcrumbs";
import { JsonLd } from "@components/seo/JsonLd";
import { CaseStudyCta } from "@components/caseStudies/CaseStudyCta";
import { IndustryPill } from "@components/caseStudies/IndustryPill";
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
        <ul className="mx-auto flex max-w-site flex-col gap-12 lg:gap-20">
          {CASE_STUDIES.map((study, i) => {
            // The photo swaps sides row by row; the white card always overlaps it.
            const flip = i % 2 === 1;
            return (
              <li key={study.slug} className="group relative grid grid-cols-1 lg:grid-cols-12 lg:items-center">
                <div
                  className={`relative aspect-[3/2] overflow-hidden rounded-3xl bg-grey-accent lg:row-start-1 ${
                    flip ? "lg:col-start-6 lg:col-end-13" : "lg:col-start-1 lg:col-end-8"
                  }`}
                >
                  <Image
                    src={study.image}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 100vw, 820px"
                    preload={i === 0}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div
                  className={`relative z-10 mx-4 -mt-16 rounded-3xl bg-white p-6 shadow-[0_30px_70px_-28px_rgba(15,23,80,0.4)] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_40px_80px_-28px_rgba(0,0,255,0.4)] has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2 sm:p-9 lg:row-start-1 lg:mx-0 lg:mt-0 lg:p-11 ${
                    flip ? "lg:col-start-1 lg:col-end-7" : "lg:col-start-7 lg:col-end-13"
                  }`}
                >
                  <IndustryPill industry={study.industry} />
                  <h2 className="mt-5 font-notch text-[26px] font-bold leading-[1.15] text-balance text-dark sm:text-[34px]">
                    <Link
                      href={caseStudyPath(study)}
                      className="transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none"
                    >
                      {study.service}
                      <span className="sr-only">: {study.industry} case study</span>
                    </Link>
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-dark/75 lg:text-[17px]">{study.summary}</p>
                  <div className="mt-6 flex flex-col items-start gap-5 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                      <span className="block font-notch text-[42px] font-bold leading-none text-primary">{study.result.figure}</span>
                      <span className="mt-1.5 block font-notch text-[17px] font-bold leading-snug text-dark">{study.result.text}</span>
                    </p>
                    <span
                      aria-hidden="true"
                      className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-[5px] bg-primary px-6 py-3 text-[15px] font-bold text-white transition-colors group-hover:bg-blue"
                    >
                      Read Case Study
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <CaseStudyCta secondary={{ href: "/solutions", label: "All staffing solutions" }} />
    </div>
  );
}
