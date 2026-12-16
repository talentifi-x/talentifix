import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudyPath, type CaseStudy } from "@data/caseStudies";
import { SplitPanel } from "./SplitPanel";

/** Case studies as tiles: result and industry side by side, then the service and a link. */
export function CaseStudyTiles({ studies, columns = 3 }: { studies: CaseStudy[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {studies.map((study) => (
        <li
          key={study.slug}
          className="hover-pop group relative flex flex-col overflow-hidden rounded-2xl border border-[#dbe4fa] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_14px_30px_-24px_rgba(0,0,255,0.22)] hover:border-primary/30 hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_22px_40px_-24px_rgba(0,0,255,0.35)] has-focus-visible:border-primary has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2"
        >
          <SplitPanel
            sizes="(max-width: 767px) 100vw, 700px"
            className="min-h-[180px] lg:min-h-[200px]"
            left={
              <span className="px-3 py-6 font-notch text-[19px] font-bold leading-[1.2] lg:text-[20px]">
                <span className="block text-[32px] leading-none text-secondary lg:text-[36px]">{study.result.figure}</span>
                <span className="mt-2 block">{study.result.text}</span>
              </span>
            }
            right={<span className="px-3 py-6 font-notch text-[20px] font-bold leading-[1.2] lg:text-[22px]">{study.industry}</span>}
          />
          <div className="flex flex-1 flex-col p-6">
            <h3 className="flex-1 font-notch text-[19px] font-bold leading-snug text-dark">
              {/* The whole tile is clickable. */}
              <Link
                href={caseStudyPath(study)}
                className="transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
              >
                {study.service}
                <span className="sr-only">: {study.industry} case study</span>
              </Link>
            </h3>
            <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary">
              Read More
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
