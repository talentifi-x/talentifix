import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@data/caseStudies";
import { CaseStudyCards } from "@components/caseStudies/CaseStudyCards";

/**
 * Client case studies, straight after the client logos: the logos say who we
 * work with, these say what we delivered.
 */
export function CaseStudiesSection() {
  return (
    <section aria-labelledby="case-studies-heading" className="w-full bg-white px-site py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-site">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between lg:mb-12">
          <div className="flex flex-col gap-4">
            <h2 id="case-studies-heading" className="font-notch text-[30px] font-bold leading-tight text-dark md:text-[42px] lg:text-[54px]">
              Case Studies<span className="text-secondary">.</span>
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-dark/70 md:text-lg">
              How we delivered high-volume and short-notice hiring for Paytm, L&amp;T Finance and Equitas Small Finance Bank.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="hover-pop flex w-fit shrink-0 items-center gap-2 rounded-[5px] bg-[#0000FF] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white hover:bg-blue"
          >
            View All
            <span className="sr-only"> case studies</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <CaseStudyCards studies={CASE_STUDIES.slice(0, 3)} />
      </div>
    </section>
  );
}
