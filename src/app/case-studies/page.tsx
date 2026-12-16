import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@components/seo/Breadcrumbs";
import { JsonLd } from "@components/seo/JsonLd";
import { CaseStudyCta } from "@components/caseStudies/CaseStudyCta";
import { ClientMark } from "@components/caseStudies/ClientMark";
import { CASE_STUDIES, caseStudyPath } from "@data/caseStudies";
import { absoluteUrl, buildTitle, jsonLdGraph, pageMetadata, pageShareImage, webPageNode } from "@lib/seo";

const PATH = "/case-studies";
const NAME = "Client case studies: bulk and volume hiring";

export const metadata: Metadata = pageMetadata({
  title: buildTitle("Client Case Studies: Bulk Hiring in India", NAME),
  description:
    "How TalentiFi-X delivered bulk and high-volume hiring for Paytm, L&T Finance and Equitas Small Finance Bank: the challenge, our approach and the results.",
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
              name: study.h1,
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
              How we delivered high-volume and short-notice hiring for Paytm, L&amp;T Finance and Equitas Small Finance Bank: what
              each client needed, what we did and what came of it.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Case studies" className="w-full bg-grey-accent/60 px-site py-16 lg:py-24">
        <ul className="mx-auto flex max-w-site flex-col gap-6 lg:gap-8">
          {CASE_STUDIES.map((study) => (
            <li
              key={study.slug}
              className="group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-[box-shadow,border-color] duration-300 hover:border-primary/30 hover:shadow-[0_24px_60px_-32px_rgba(0,0,255,0.4)] has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2 lg:grid-cols-12"
            >
              <div className="flex flex-col p-6 sm:p-9 lg:col-span-7 lg:p-11">
                <div className="flex min-h-12 items-center">
                  <ClientMark study={study} />
                </div>
                <h2 className="mt-5 font-notch text-[25px] font-bold leading-[1.15] text-dark sm:text-[32px]">
                  <Link
                    href={caseStudyPath(study)}
                    className="transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none"
                  >
                    {study.h1}
                  </Link>
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-dark/75 sm:text-[17px]">{study.summary}</p>
                <span aria-hidden="true" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
                  Read the case study
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              <ul className="flex flex-col justify-center divide-y divide-white/15 bg-linear-to-br from-primary to-blue px-6 py-3 text-white sm:px-9 lg:col-span-5 lg:px-11 lg:py-6">
                {study.stats.map((stat) => (
                  <li key={stat.label} className="py-5">
                    <span className="block font-notch text-[30px] font-bold leading-none sm:text-[36px]">{stat.value}</span>
                    <span className="mt-2 block text-[15px] leading-snug text-white/85">{stat.label}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <CaseStudyCta secondary={{ href: "/solutions", label: "All staffing solutions" }} />
    </div>
  );
}
