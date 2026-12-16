import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudyPath, type CaseStudy } from "@data/caseStudies";
import { IndustryPill } from "./IndustryPill";

/** Photo cards: a white card with the result overlaps the photo above it. */
export function CaseStudyCards({ studies }: { studies: CaseStudy[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
      {studies.map((study) => (
        <li key={study.slug} className="group relative flex flex-col">
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-grey-accent">
            <Image
              src={study.image}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 480px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <div className="relative mx-4 -mt-20 flex flex-1 flex-col items-center rounded-2xl bg-white px-5 pb-7 text-center shadow-[0_24px_50px_-20px_rgba(15,23,80,0.35)] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_32px_60px_-20px_rgba(0,0,255,0.4)] has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2 lg:mx-5">
            <IndustryPill industry={study.industry} className="-mt-[18px]" />
            <p className="mt-5">
              <span className="block font-notch text-[46px] font-bold leading-none text-primary lg:text-[52px]">{study.result.figure}</span>
              <span className="mt-2 block font-notch text-[20px] font-bold leading-snug text-dark">{study.result.text}</span>
            </p>
            <p className="mt-3 flex-1 text-[16px] leading-relaxed text-pretty text-dark/70">{study.cardText}</p>
            <Link
              href={caseStudyPath(study)}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-[5px] bg-primary px-6 py-3 text-[15px] font-bold text-white transition-colors after:absolute after:inset-0 after:rounded-2xl hover:bg-blue focus-visible:outline-none"
            >
              Read Case Study
              <span className="sr-only">: {study.name}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Dark section for the foot of a case study: copy on the left, the other case studies on the right. */
export function MoreCaseStudies({ studies }: { studies: CaseStudy[] }) {
  return (
    <section aria-labelledby="more" className="w-full bg-dark px-site py-16 text-white lg:py-24">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-4">
          <h2 id="more" className="font-notch text-[32px] font-bold leading-[1.1] sm:text-[40px] lg:text-[46px]">
            More case studies<span className="text-secondary">.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-white/75">See how we delivered for clients in other industries.</p>
          <Link href="/case-studies" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-secondary transition-all hover:gap-3">
            View all case studies <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-8 lg:gap-6">
          {studies.map((study) => (
            <li
              key={study.slug}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition-colors duration-300 hover:bg-white/[0.12] has-focus-visible:ring-2 has-focus-visible:ring-secondary"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={study.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, 460px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <IndustryPill industry={study.industry} className="absolute left-3 top-3" />
              </div>
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <h3 className="font-notch text-[22px] font-bold leading-snug">
                  <Link href={caseStudyPath(study)} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
                    {study.service}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-[16px] leading-relaxed text-white/75">{study.cardText}</p>
                <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-bold text-secondary">
                  Case study
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
