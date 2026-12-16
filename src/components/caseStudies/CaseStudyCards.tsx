import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudyPath, type CaseStudy } from "@data/caseStudies";
import { ClientMark } from "./ClientMark";

/** Client case studies as cards: the client, the headline figure, then the result. */
export function CaseStudyCards({ studies, columns = 3 }: { studies: CaseStudy[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {studies.map((study) => {
        const [lead] = study.stats;
        return (
          <li
            key={study.slug}
            className="hover-pop group relative flex flex-col overflow-hidden rounded-2xl border border-[#dbe4fa] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_14px_30px_-24px_rgba(0,0,255,0.22)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_22px_40px_-24px_rgba(0,0,255,0.35)] has-focus-visible:border-primary has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2 lg:p-7"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-linear-to-r from-primary to-secondary" />
            <div className="flex min-h-14 items-center">
              <ClientMark study={study} />
            </div>
            <p className="mt-5 border-t border-gray-200/80 pt-5">
              <span className="block font-notch text-[40px] font-bold leading-none text-primary lg:text-[44px]">{lead.value}</span>
              <span className="mt-2 block text-[15px] font-medium leading-snug text-dark/70">{lead.label}</span>
            </p>
            <h3 className="mt-6 font-notch text-[20px] font-bold leading-snug text-dark">
              {/* The whole card is clickable; the link text stays the case study's title. */}
              <Link
                href={caseStudyPath(study)}
                className="transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
              >
                {study.h1}
              </Link>
            </h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-dark/70">{study.cardText}</p>
            <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Read the case study
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
