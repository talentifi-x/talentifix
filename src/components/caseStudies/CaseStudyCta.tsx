import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Closing call to action, in the style of the talent and service pages. */
export function CaseStudyCta({ secondary }: { secondary: { href: string; label: string } }) {
  return (
    <section className="w-full px-site py-16 lg:py-24">
      <div className="relative mx-auto max-w-site overflow-hidden rounded-3xl bg-linear-to-br from-primary to-blue px-6 py-12 sm:px-10 md:px-14 md:py-16">
        <span className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 lg:max-w-[720px]">
            <h2 className="font-notch text-[28px] font-bold leading-[1.12] text-white sm:text-[36px] lg:text-[40px]">
              Hiring in volume or at short notice<span className="text-secondary">?</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/85">
              Tell us the roles, the locations and the numbers you need, and we will talk through how we would deliver them.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Link
              href="/start-hiring"
              className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-white px-6 py-3 font-sans font-semibold text-primary transition-colors hover:bg-white/90"
            >
              Start hiring <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link href={secondary.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-white transition-all hover:gap-3">
              {secondary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="text-[14px] text-white/75">We reply within 4 business hours.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
