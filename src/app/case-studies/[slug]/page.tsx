import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@components/seo/Breadcrumbs";
import { JsonLd } from "@components/seo/JsonLd";
import { ContentBlock } from "@components/content/ContentBlocks";
import { TwoTone } from "@components/content/ContentPageView";
import { CaseStudyCards } from "@components/caseStudies/CaseStudyCards";
import { CaseStudyCta } from "@components/caseStudies/CaseStudyCta";
import { ClientMark } from "@components/caseStudies/ClientMark";
import { CASE_STUDIES, caseStudyBySlug, caseStudyPath } from "@data/caseStudies";
import type { Block } from "@data/content/types";
import { ORG_ID, absoluteUrl, buildTitle, jsonLdGraph, pageMetadata, pageShareImage, webPageNode } from "@lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = caseStudyBySlug((await params).slug);
  if (!study) return {};
  const path = caseStudyPath(study);
  return pageMetadata({
    title: buildTitle(study.title, study.h1),
    description: study.description,
    path,
    image: pageShareImage(path, study.h1),
    type: "article",
    publishedTime: study.published,
    modifiedTime: study.published,
  });
}

/** One section: heading on the left, its opening text on the right, then the detail. */
function StudySection({
  heading,
  intro,
  blocks = [],
  closing,
  tinted = false,
}: {
  heading: string;
  intro: string[];
  blocks?: Block[];
  closing?: string;
  tinted?: boolean;
}) {
  return (
    <section className={`w-full px-site py-14 lg:py-20 ${tinted ? "bg-grey-accent/60" : "bg-white"}`}>
      <div className="mx-auto max-w-site">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-14">
          <h2 className="font-notch text-[27px] font-bold leading-[1.12] text-balance text-dark sm:text-[36px] lg:col-span-5 lg:text-[40px]">
            <TwoTone text={heading} />
          </h2>
          <div className="space-y-5 lg:col-span-7">
            {intro.map((text) => (
              <p key={text} className="text-[18px] leading-[1.7] text-dark/80">
                {text}
              </p>
            ))}
          </div>
        </div>
        {blocks.length > 0 && (
          <div className="mt-10 flex flex-col gap-8 lg:mt-12">
            {blocks.map((block, i) => (
              <ContentBlock key={i} block={block} posts={{}} />
            ))}
          </div>
        )}
        {closing && (
          <p className="mt-10 max-w-4xl border-l-4 border-secondary pl-5 font-notch text-[19px] font-bold leading-snug text-dark sm:text-[21px]">
            {closing}
          </p>
        )}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const study = caseStudyBySlug((await params).slug);
  if (!study) notFound();
  const path = caseStudyPath(study);
  const url = absoluteUrl(path);
  const others = CASE_STUDIES.filter((other) => other.slug !== study.slug);
  const { challenge, approach, impact, why } = study;
  const headline = study.h1.slice(study.client.length + 2);

  return (
    <div className="w-full bg-white">
      <JsonLd
        data={jsonLdGraph(webPageNode(path, study.h1), {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: study.h1,
          description: study.description,
          datePublished: study.published,
          dateModified: study.published,
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          about: { "@type": "Organization", name: study.client },
          mainEntityOfPage: { "@id": `${url}#webpage` },
          image: `${url}/opengraph-image`,
          inLanguage: "en",
        })}
      />

      {/* Hero: the result, beside the facts of the engagement */}
      <section
        className="w-full px-site pb-12 pt-3 lg:pb-16"
        style={{
          backgroundImage:
            "radial-gradient(48rem 26rem at 88% -8%, rgba(0, 221, 226, 0.14), transparent 70%), radial-gradient(42rem 24rem at 0% 0%, rgba(0, 0, 255, 0.06), transparent 70%)",
        }}
      >
        <div className="mx-auto max-w-site">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Case studies", href: "/case-studies" },
              { name: study.client, href: path },
            ]}
            className="mb-3"
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full border border-primary/25 bg-white/70 px-3.5 py-1.5 font-notch text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Client case study
              </span>
              <h1 className="mt-4 font-notch text-[31px] font-bold leading-[1.08] text-balance text-dark sm:text-[42px] lg:text-[48px]">
                {/* The client on its own line, so the headline never breaks inside "high-volume". */}
                <span className="block">{study.client}: </span>
                <TwoTone text={headline} />
              </h1>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-dark/75 sm:text-[18px]">{study.summary}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/start-hiring"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-primary px-6 py-3 font-sans font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Start hiring <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex min-h-11 items-center rounded-sm border border-primary bg-white/70 px-6 py-3 font-sans font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  All case studies
                </Link>
              </div>
            </div>
            <aside
              aria-label="At a glance"
              className="relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white/90 p-6 shadow-[0_24px_60px_-28px_rgba(0,0,255,0.35)] sm:p-7 lg:col-span-5"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary to-secondary" aria-hidden="true" />
              <div className="flex min-h-12 items-center">
                <ClientMark study={study} />
              </div>
              <dl className="mt-4 divide-y divide-gray-200/80 border-t border-gray-200/80">
                {study.atAGlance.map(({ metric, figure }) => (
                  <div key={metric} className="grid grid-cols-1 gap-1 py-3 last:pb-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
                    <dt className="text-[14px] font-semibold text-dark/60">{metric}</dt>
                    <dd className="text-[14px] font-medium leading-snug text-dark">{figure}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Headline figures */}
      <section aria-label="Results in figures" className="w-full bg-linear-to-r from-primary to-blue px-site">
        <ul className="mx-auto grid max-w-site grid-cols-1 divide-y divide-white/20 text-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {study.stats.map((stat) => (
            <li key={stat.label} className="py-7 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0">
              <span className="block font-notch text-[34px] font-bold leading-none lg:text-[46px]">{stat.value}</span>
              <span className="mt-3 block text-[15px] leading-snug text-white/85 lg:text-[16px]">{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <StudySection
        heading="The client's challenge"
        intro={challenge.paragraphs}
        blocks={challenge.points ? [{ type: "cards", items: challenge.points, columns: 2 }] : []}
        closing={challenge.closing}
      />
      <StudySection tinted heading="Our approach" intro={[approach.intro]} blocks={[{ type: "steps", items: approach.steps }]} />
      <StudySection
        heading="The impact"
        intro={[impact.intro]}
        blocks={[
          ...(impact.table ? [{ type: "table", ...impact.table, mobileLayout: "stack" } satisfies Block] : []),
          { type: "cards", items: impact.points, columns: impact.points.length === 3 ? 3 : 2 },
        ]}
      />
      <StudySection
        tinted
        heading="Challenges and how we solved them"
        intro={[]}
        blocks={[{ type: "table", head: ["Challenge", "What made it hard", "How we handled it"], rows: study.solved, mobileLayout: "stack" }]}
      />
      <StudySection heading="Our retention approach" intro={[study.retention]} />
      <StudySection tinted heading="Why TalentiFi-X" intro={[why.intro]} blocks={[{ type: "cards", items: why.points, columns: 2 }]} />

      <section className="w-full bg-white px-site pt-14 lg:pt-20">
        <div className="mx-auto max-w-site">
          <h2 className="mb-8 font-notch text-[27px] font-bold leading-[1.12] text-dark sm:text-[36px] lg:mb-10 lg:text-[40px]">
            <TwoTone text="More case studies" />
          </h2>
          <CaseStudyCards studies={others} columns={2} />
        </div>
      </section>

      <CaseStudyCta secondary={{ href: "/case-studies", label: "All case studies" }} />
    </div>
  );
}
