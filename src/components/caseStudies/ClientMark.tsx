import Image from "next/image";
import type { CaseStudy } from "@data/caseStudies";

/** The client's logo, or their name set in type when there is no logo file. */
export function ClientMark({ study }: { study: CaseStudy }) {
  if (!study.logo) return <span className="font-notch text-[21px] font-bold leading-tight text-dark">{study.client}</span>;
  return (
    <Image
      src={study.logo.src}
      alt={`${study.client} logo`}
      width={study.logo.width}
      height={study.logo.height}
      unoptimized
      className="h-auto max-w-full object-contain object-left"
      style={{ width: study.logo.width, marginLeft: -(study.logo.blankLeft ?? 0) }}
    />
  );
}
