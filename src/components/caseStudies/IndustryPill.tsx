import { CreditCard, HandCoins, Landmark, type LucideIcon } from "lucide-react";
import type { CaseStudy } from "@data/caseStudies";

const ICON: Record<CaseStudy["industry"], LucideIcon> = {
  Fintech: CreditCard,
  "Financial Services": HandCoins,
  Banking: Landmark,
};

/** The client's industry, shown where a client name would be. */
export function IndustryPill({ industry, className = "" }: { industry: CaseStudy["industry"]; className?: string }) {
  const Icon = ICON[industry];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[14px] font-semibold text-white ${className}`}>
      <Icon aria-hidden="true" className="size-4 text-secondary" strokeWidth={2.2} />
      {industry}
    </span>
  );
}
