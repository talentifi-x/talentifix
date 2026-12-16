import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@components/seo/Breadcrumbs";
import { JsonLd } from "@components/seo/JsonLd";
import { CaseStudyCta } from "@components/caseStudies/CaseStudyCta";
import { MoreCaseStudies } from "@components/caseStudies/CaseStudyCards";
import { IndustryPill } from "@components/caseStudies/IndustryPill";
import { ContentBlock } from "@components/content/ContentBlocks";
import { TwoTone } from "@components/content/ContentPageView";
import { CASE_STUDIES, caseStudyBySlug, caseStudyPath } from "@data/caseStudies";
import { ORG_ID, absoluteUrl, buildTitle, jsonLdGraph, pageMetadata, pageShareImage, webPageNode } from "@lib/seo";

type Props = { params: Promise<{ slug: string }> };

const HEADING = "font-notch text-[28px] font-bold leading-[1.12] text-balance text-dark sm:text-[36px] lg:text-[42px]";

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = caseStudyBySlug((await params).slug);
  if (!study) return {};
  const path = caseStudyPath(study);
  return pageMetadata({
    title: buildTitle(study.title, study.name),
    description: study.description,
    path,
    image: pageShareImage(path, study.name),
    type: "article",
    publishedTime: study.published,
    modifiedTime: study.updated,
  });
}

/** Section opening: heading on the left, its text on the right. */
function Opening({ id, heading, text }: { id: string; heading: string; text?: string }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-14">
      <h2 id={id} className={`lg:col-span-5 ${HEADING}`}>
        <TwoTone text={heading} />
      </h2>
      {text && <p className="text-[17px] leading-[1.7] text-dark/80 lg:col-span-7 lg:text-[18px]">{text}</p>}
    </div>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const study = caseStudyBySlug((await params).slug);
  // Case studies that were renamed or withdrawn go to the full list.
  if (!study) permanentRedirect("/case-studies");
  const path = caseStudyPath(study);
  const url = absoluteUrl(path);
  const others = CASE_STUDIES.filter((other) => other.slug !== study.slug);

  return (
    <div className="w-full bg-white">
      <JsonLd
        data={jsonLdGraph(webPageNode(path, study.name), {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: study.name,
          description: study.description,
          datePublished: study.published,
          dateModified: study.updated,
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          about: { "@type": "Thing", name: `${study.industry} hiring` },
          mainEntityOfPage: { "@id": `${url}#webpage` },
          image: `${url}/opengraph-image`,
          inLanguage: "en",
        })}
      />

      {/* Hero: the story on the left; the result card overlaps the photo on the right */}
      <section
        className="w-full px-site pb-14 pt-3 lg:pb-20"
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
              { name: study.industry, href: path },
            ]}
            className="mb-5"
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <IndustryPill industry={study.industry} />
              <h1 className="mt-5 font-notch text-[36px] font-bold leading-[1.06] text-balance text-dark sm:text-[48px] lg:text-[56px]">
                <TwoTone text={study.service} />
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-dark/75 sm:text-[19px]">{study.summary}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/start-hiring"
                  className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-primary px-6 py-3 font-sans font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Start hiring <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex min-h-12 items-center rounded-sm border border-primary bg-white/70 px-6 py-3 font-sans font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  All case studies
                </Link>
              </div>
            </div>
            <div className="relative pb-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-grey-accent">
                <Image src={study.image} alt="" fill preload sizes="(max-width: 1023px) 100vw, 680px" className="object-cover" />
              </div>
              <p className="absolute bottom-0 left-5 max-w-[78%] rounded-2xl bg-white px-6 py-5 shadow-[0_24px_60px_-20px_rgba(15,23,80,0.45)] lg:-left-8 lg:px-8 lg:py-6">
                <span className="block font-notch text-[46px] font-bold leading-none text-primary lg:text-[64px]">{study.result.figure}</span>
                <span className="mt-2 block font-notch text-[18px] font-bold leading-snug text-dark lg:text-[20px]">{study.result.text}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="glance" className="w-full px-site pb-14 lg:pb-20">
        <div className="mx-auto max-w-site rounded-3xl bg-linear-to-br from-primary to-blue p-6 text-white sm:p-9 lg:p-12">
          <h2 id="glance" className="font-notch text-[28px] font-bold leading-[1.12] sm:text-[36px] lg:text-[42px]">
            At a glance<span className="text-secondary">.</span>
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:mt-8 lg:grid-cols-3">
            {study.atAGlance.map(({ metric, figure }) => (
              <div key={metric} className="border-t border-white/25 py-5">
                <dt className="text-[14px] font-semibold text-secondary">{metric}</dt>
                <dd className="mt-1.5 text-[17px] font-medium leading-snug">{figure}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="challenge" className="w-full bg-grey-accent/60 px-site py-14 lg:py-20">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="challenge" className={HEADING}>
              <TwoTone text="The client's challenge" />
            </h2>
            <div className="mt-5 space-y-4">
              {study.challenge.intro.map((text) => (
                <p key={text} className="text-[17px] leading-[1.7] text-dark/80 lg:text-[18px]">
                  {text}
                </p>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-7">
            {study.challenge.points.map((point) => (
              <div key={point.text} className="rounded-2xl border border-[#dbe4fa] bg-white p-6">
                {point.title && <h3 className="mb-2 font-notch text-[20px] font-bold leading-snug text-dark">{point.title}</h3>}
                <p className="text-[17px] leading-[1.6] text-dark/80">{point.text}</p>
              </div>
            ))}
            {study.challenge.closing && (
              <p className="rounded-2xl bg-linear-to-br from-primary to-blue p-6 text-[18px] font-semibold leading-snug text-white">{study.challenge.closing}</p>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach" className="w-full bg-white px-site py-14 lg:py-20">
        <div className="mx-auto flex max-w-site flex-col gap-10">
          <Opening id="approach" heading="Our approach" text={study.approach.intro} />
          <ContentBlock block={{ type: "steps", items: study.approach.steps }} posts={{}} />
        </div>
      </section>

      <section aria-labelledby="why" className="w-full bg-grey-accent/60 px-site py-14 lg:py-20">
        <div className="mx-auto flex max-w-site flex-col gap-10">
          <Opening id="why" heading="Why TalentiFi-X" text={study.why.intro} />
          <ContentBlock block={{ type: "cards", items: study.why.points, columns: 2 }} posts={{}} />
        </div>
      </section>

      <section aria-labelledby="impact" className="w-full bg-white px-site py-14 lg:py-20">
        <div className="mx-auto flex max-w-site flex-col gap-10">
          <Opening id="impact" heading="Impact" text={study.impact.intro} />
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {study.impact.figures.map((figure) => (
              <div
                key={figure.label}
                className="flex flex-col-reverse justify-end gap-3 rounded-3xl border border-[#cfeaf6] bg-linear-to-b from-white to-[#dff7fb] p-5 shadow-[0_20px_40px_-30px_rgba(0,0,255,0.45)] lg:p-7"
              >
                <dt className="text-[15px] font-medium leading-snug text-dark/75 lg:text-[16px]">{figure.label}</dt>
                <dd className="bg-linear-to-r from-primary to-[#0091d5] bg-clip-text font-notch text-[28px] font-bold leading-[1.05] text-transparent sm:text-[38px] lg:text-[40px]">
                  {figure.value}
                </dd>
              </div>
            ))}
          </dl>
          {study.impact.table && <ContentBlock block={{ type: "table", ...study.impact.table, mobileLayout: "stack" }} posts={{}} />}
          <ContentBlock block={{ type: "cards", items: study.impact.points, columns: study.impact.points.length === 3 ? 3 : 2 }} posts={{}} />
        </div>
      </section>

      <section aria-labelledby="solved" className="w-full bg-grey-accent/60 px-site py-14 lg:py-20">
        <div className="mx-auto flex max-w-site flex-col gap-8 lg:gap-10">
          <h2 id="solved" className={HEADING}>
            <TwoTone text="Challenges and how we solved them" />
          </h2>
          <ContentBlock
            block={{ type: "table", head: ["Challenge", "What made it hard", "How we handled it"], rows: study.solved, mobileLayout: "stack" }}
            posts={{}}
          />
        </div>
      </section>

      <section aria-labelledby="retention" className="w-full bg-white px-site py-14 lg:py-20">
        <div className="mx-auto max-w-site">
          <Opening id="retention" heading="Our retention approach" text={study.retention} />
        </div>
      </section>

      <MoreCaseStudies studies={others} />

      <CaseStudyCta secondary={{ href: "/case-studies", label: "All case studies" }} />
    </div>
  );
}
