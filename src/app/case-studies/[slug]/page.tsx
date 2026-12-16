import type { Metadata } from "next";
import Image from "next/image";
import { permanentRedirect } from "next/navigation";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@components/seo/Breadcrumbs";
import { JsonLd } from "@components/seo/JsonLd";
import { CaseStudyCta } from "@components/caseStudies/CaseStudyCta";
import { CaseStudyTiles } from "@components/caseStudies/CaseStudyTiles";
import { SplitPanel } from "@components/caseStudies/SplitPanel";
import { ContentBlock } from "@components/content/ContentBlocks";
import { CASE_STUDIES, caseStudyBySlug, caseStudyPath } from "@data/caseStudies";
import { ORG_ID, absoluteUrl, buildTitle, jsonLdGraph, pageMetadata, pageShareImage, webPageNode } from "@lib/seo";

type Props = { params: Promise<{ slug: string }> };

const HEADING = "font-notch text-[30px] font-bold leading-[1.12] text-dark sm:text-[38px] lg:text-[46px]";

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

function Dot() {
  return <span className="text-secondary">.</span>;
}

function Photo({ image, className = "" }: { image: { src: string; alt: string }; className?: string }) {
  return (
    <div className={`relative aspect-[3/2] overflow-hidden rounded-2xl bg-grey-accent shadow-[0_24px_60px_-32px_rgba(0,0,255,0.4)] ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1023px) 100vw, 680px" className="object-cover" />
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

      <div className="w-full px-site pt-3">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Case studies", href: "/case-studies" },
            { name: study.industry, href: path },
          ]}
          className="mx-auto mb-3 max-w-site"
        />
      </div>

      {/* Hero: the result beside the industry */}
      <h1>
        <SplitPanel
          sizes="100vw"
          className="min-h-[260px] md:min-h-[340px] lg:min-h-[400px]"
          left={
            <span className="max-w-[560px] px-4 py-12 font-notch text-[23px] font-bold leading-[1.15] md:px-8 md:text-[36px] lg:text-[46px]">
              <span className="block text-[38px] leading-none text-secondary md:text-[60px] lg:text-[80px]">{study.result.figure}</span>
              <span className="mt-3 block">{study.result.text}</span>
              <span className="sr-only">, </span>
            </span>
          }
          right={
            <span className="max-w-[560px] px-4 py-12 font-notch text-[24px] font-bold leading-[1.15] md:px-8 md:text-[40px] lg:text-[54px]">
              {study.industry}
            </span>
          }
        />
      </h1>

      <section aria-labelledby="glance" className="w-full bg-white px-site py-14 lg:py-20">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 id="glance" className={HEADING}>
              At a Glance
              <Dot />
            </h2>
            <p className="mt-5 text-[18px] leading-[1.7] text-dark/80 lg:text-[20px]">{study.summary}</p>
          </div>
          <Photo image={study.overviewImage} />
        </div>
        <div className="mx-auto mt-12 max-w-site lg:mt-16">
          <dl className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {study.atAGlance.map(({ metric, figure }) => (
              <div key={metric} className="rounded-xl border border-[#dbe4fa] border-l-4 border-l-primary bg-white p-5">
                <dt className="text-[14px] font-semibold text-primary">{metric}</dt>
                <dd className="mt-1.5 text-[16px] font-medium leading-snug text-dark">{figure}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="challenges" className="w-full bg-grey-accent/60 px-site py-14 lg:py-20">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Photo image={study.challengesImage} className="order-last lg:order-first" />
          <div>
            <h2 id="challenges" className={HEADING}>
              The Client&apos;s Challenge
              <Dot />
            </h2>
            <div className="mt-5 space-y-4">
              {study.challenge.intro.map((text) => (
                <p key={text} className="text-[17px] leading-[1.6] text-dark/80 lg:text-[18px]">
                  {text}
                </p>
              ))}
            </div>
            <ul className="mt-6 space-y-5">
              {study.challenge.points.map((text) => (
                <li key={text} className="flex gap-4">
                  <span aria-hidden="true" className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                  <span className="text-[17px] leading-[1.6] text-dark/80 lg:text-[18px]">{text}</span>
                </li>
              ))}
            </ul>
            {study.challenge.closing && (
              <p className="mt-6 border-l-4 border-secondary pl-5 text-[17px] font-semibold leading-[1.6] text-dark lg:text-[18px]">
                {study.challenge.closing}
              </p>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach" className="w-full bg-linear-to-br from-primary to-blue px-site py-14 text-white lg:py-20">
        <div className="mx-auto max-w-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="approach" className="font-notch text-[30px] font-bold leading-[1.12] sm:text-[38px] lg:text-[46px]">
              Our Approach
              <Dot />
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/85 lg:text-[18px]">{study.approach.intro}</p>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {study.approach.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-white/20 bg-white/10 p-6">
                <span aria-hidden="true" className="font-notch text-[34px] font-bold leading-none text-secondary">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-notch text-[19px] font-bold leading-snug">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="why" className="w-full bg-white px-site py-14 lg:py-20">
        <div className="mx-auto max-w-site">
          <div className="mb-8 max-w-4xl lg:mb-10">
            <h2 id="why" className={HEADING}>
              Why <span className="text-primary">TalentiFi-X</span>
              <Dot />
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-dark/80 lg:text-[19px]">{study.why.intro}</p>
          </div>
          <ContentBlock block={{ type: "cards", items: study.why.points, columns: 2 }} posts={{}} />
        </div>
      </section>

      <section aria-labelledby="impact" className="w-full bg-grey-accent/60 px-site py-14 lg:py-20">
        <div className="mx-auto max-w-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="impact" className={HEADING}>
              Impact
              <Dot />
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-dark/75 lg:text-[18px]">{study.impact.intro}</p>
          </div>
          {/* Four linked circles: a row from 1024px, two by two below that. */}
          <ul className="mx-auto mt-10 grid max-w-[560px] grid-cols-2 lg:mt-12 lg:max-w-[1160px] lg:grid-cols-4">
            {study.impact.figures.map((figure) => (
              <li
                key={figure.label}
                className="-mx-1.5 -my-1.5 flex aspect-square flex-col items-center justify-center rounded-full border-2 border-primary/25 px-4 text-center lg:-mx-3 lg:my-0 lg:px-8"
              >
                <span className="font-notch text-[25px] font-bold leading-none text-primary md:text-[36px]">{figure.value}</span>
                <span className="mt-2 block max-w-[170px] text-[13px] font-medium leading-snug text-dark/75 md:mt-3 md:text-[16px]">{figure.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-8 lg:mt-16">
            {study.impact.table && <ContentBlock block={{ type: "table", ...study.impact.table, mobileLayout: "stack" }} posts={{}} />}
            <ContentBlock block={{ type: "cards", items: study.impact.points, columns: study.impact.points.length === 3 ? 3 : 2 }} posts={{}} />
          </div>
        </div>
      </section>

      <section aria-labelledby="solved" className="w-full bg-white px-site py-14 lg:py-20">
        <div className="mx-auto max-w-site">
          <h2 id="solved" className={`mb-8 lg:mb-10 ${HEADING}`}>
            Challenges and How We Solved Them
            <Dot />
          </h2>
          <ContentBlock
            block={{ type: "table", head: ["Challenge", "What made it hard", "How we handled it"], rows: study.solved, mobileLayout: "stack" }}
            posts={{}}
          />
        </div>
      </section>

      <section aria-labelledby="retention" className="w-full bg-grey-accent/60 px-site py-14 lg:py-20">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-14">
          <h2 id="retention" className={`lg:col-span-5 ${HEADING}`}>
            Our Retention Approach
            <Dot />
          </h2>
          <p className="text-[17px] leading-[1.7] text-dark/80 lg:col-span-7 lg:text-[18px]">{study.retention}</p>
        </div>
      </section>

      <section aria-labelledby="more" className="w-full bg-white px-site pt-14 lg:pt-20">
        <div className="mx-auto max-w-site">
          <h2 id="more" className={`mb-8 lg:mb-10 ${HEADING}`}>
            More Case Studies
            <Dot />
          </h2>
          <CaseStudyTiles studies={others} columns={2} />
        </div>
      </section>

      <CaseStudyCta secondary={{ href: "/case-studies", label: "All case studies" }} />
    </div>
  );
}
