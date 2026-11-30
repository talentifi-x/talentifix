import Link from "next/link";
import { Boxes, Cloud } from "lucide-react";
import { visiblePageById } from "@data/content";

export function SolutionsSpecialistStaffing() {
  const services = [
    { id: "service-cloud-devops", Icon: Cloud },
    { id: "service-erp-sap", Icon: Boxes },
  ];

  return (
    <section id="specialist-staffing" aria-labelledby="specialist-staffing-heading" className="w-full bg-white px-site py-16 lg:py-24">
      <div className="max-w-site mx-auto">
        <p className="font-notch font-bold text-sm uppercase tracking-[0.18em] text-primary">Specialist staffing</p>
        <h2 id="specialist-staffing-heading" className="mt-3 font-notch font-bold text-[32px] md:text-[40px] text-dark leading-tight">
          The people behind your next <span className="text-primary">program.</span>
        </h2>
        <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-dark/75">
          Build capacity for cloud platforms and enterprise systems. Explore roles, engagement models and the hiring process for your project stage.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map(({ id, Icon }) => {
            const page = visiblePageById(id);
            if (!page) return null;
            return (
              <Link key={id} href={page.path} className="group rounded-2xl border border-gray-200 bg-grey-accent/40 p-6 transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:p-8">
                <Icon className="size-10 text-primary" aria-hidden="true" />
                <h3 className="mt-5 font-notch font-bold text-[24px] text-dark group-hover:text-primary">{page.navLabel}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-dark/75">{page.summary}</p>
                <span className="mt-5 inline-block font-semibold text-primary">Explore {page.navLabel}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
