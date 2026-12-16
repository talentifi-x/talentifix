import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@data/caseStudies";
import { CaseStudyCards } from "@components/caseStudies/CaseStudyCards";

/**
 * Case studies, straight after the client logos: the logos say who we work
 * with, these say what we delivered (by industry, never by client name).
 */
export function CaseStudiesSection() {
  return (
    <section aria-labelledby="case-studies-heading" className="w-full bg-white px-site py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-site">
        <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-14">
          <h2 id="case-studies-heading" className="font-notch text-[30px] font-bold leading-tight text-dark md:text-[42px] lg:text-[54px]">
            Case Studies<span className="text-secondary">.</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-dark/70 md:text-lg">
            How we delivered high-volume and short-notice hiring for clients in fintech, financial services and banking.
          </p>
        </div>
        <CaseStudyCards studies={CASE_STUDIES.slice(0, 3)} />
        <div className="mt-12 flex justify-center">
          <Link
            href="/case-studies"
            className="hover-pop flex w-fit items-center gap-2 rounded-[5px] border-2 border-primary px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-primary hover:bg-primary hover:text-white"
          >
            View All
            <span className="sr-only"> case studies</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
