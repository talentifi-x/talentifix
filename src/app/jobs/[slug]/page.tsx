import Image from "next/image";
import Link from "next/link";
import { readableDate } from "@lib/pageDates";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Clock,
  Building2,
  Mail,
  Wallet,
  CalendarClock,
} from "lucide-react";
import {
  getSanityJobBySlug,
  type JobSalary,
  type SanityJobFull,
} from "@/sanity/lib/queries";
import { ApplyButton } from "@/components/jobs/ApplyButton";
import { JsonLd } from "@components/seo/JsonLd";
import {
  ORG_ID,
  SITE_NAME,
  SITE_URL,
  buildDescription,
  buildTitle,
  isRemote,
  jsonLdGraph,
  pageMetadata,
  toEmploymentTypes,
  toJobLocation,
} from "@lib/seo";
import { Breadcrumbs } from "@components/seo/Breadcrumbs";

export const dynamic = "force-dynamic";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const job = await getSanityJobBySlug(slug);
  if (!job) {
    return { title: "Role Not Found", robots: { index: false, follow: true } };
  }
  // buildTitle appends the brand only when it fits, so "Careers" is used as the
  // qualifier instead of a second "| TalentiFi-X".
  const description = buildDescription(
    job.metaDescription,
    job.aboutRole ??
      `Open role at ${SITE_NAME}: ${job.title}${job.location ? ` in ${job.location}` : ""}.`,
  );
  return pageMetadata({
    title: buildTitle(job.metaTitle, `${job.title} - Careers`),
    description,
    path: `/jobs/${slug}`,
  });
}

const PERIOD: Record<string, string> = { YEAR: "a year", MONTH: "a month", HOUR: "an hour" };

/** A salary that can be shown and marked up: a minimum and a currency at least. */
function usableSalary(salary: JobSalary | undefined) {
  if (!salary?.min || !salary.currency) return undefined;
  const max = salary.max && salary.max > salary.min ? salary.max : undefined;
  return { min: salary.min, max, currency: salary.currency, unit: salary.unit ?? "YEAR" };
}

/** "₹12,00,000 - ₹18,00,000 a year", in the currency's own number format. */
function formatSalary(salary: NonNullable<ReturnType<typeof usableSalary>>) {
  const money = new Intl.NumberFormat(salary.currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency: salary.currency,
    maximumFractionDigits: 0,
  });
  const range = salary.max ? `${money.format(salary.min)} - ${money.format(salary.max)}` : money.format(salary.min);
  return `${range} ${PERIOD[salary.unit] ?? ""}`.trim();
}

const formatDay = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });

/**
 * JobPosting structured data - the entry ticket for Google Jobs.
 *
 * `validThrough` and `baseSalary` are sent only when an editor has filled them
 * in Sanity, and both are also shown on the page (Google requires the markup to
 * match what the posting displays). An expiry date is never inferred: a guessed
 * date would make Google drop a live role.
 */
function buildJobSchema(job: SanityJobFull, slug: string) {
  const pageUrl = `${SITE_URL}/jobs/${slug}`;

  // Google wants a substantive description; assemble one from the role's own copy.
  const descriptionParts = [
    job.aboutRole,
    job.responsibilities?.length
      ? `What you'll do: ${job.responsibilities.join(" ")}`
      : null,
    job.requirements?.length
      ? `What we're looking for: ${job.requirements.join(" ")}`
      : null,
  ].filter(Boolean);

  const employmentTypes = toEmploymentTypes(job.employmentType);
  const location = toJobLocation(job.location);
  const remote = isRemote(job.location, job.employmentType);
  const salary = usableSalary(job.salary);

  return jsonLdGraph(
    {
      "@type": "JobPosting",
      "@id": `${pageUrl}#jobposting`,
      title: job.title,
      description:
        descriptionParts.join(" ") || `Open role at ${SITE_NAME}: ${job.title}.`,
      url: pageUrl,
      ...(job.publishedAt ? { datePosted: job.publishedAt } : {}),
      ...(job.validThrough ? { validThrough: job.validThrough } : {}),
      ...(salary
        ? {
            baseSalary: {
              "@type": "MonetaryAmount",
              currency: salary.currency,
              value: {
                "@type": "QuantitativeValue",
                ...(salary.max ? { minValue: salary.min, maxValue: salary.max } : { value: salary.min }),
                unitText: salary.unit,
              },
            },
          }
        : {}),
      ...(employmentTypes ? { employmentType: employmentTypes } : {}),
      ...(job.department ? { industry: job.department } : {}),
      ...(job.experience ? { experienceRequirements: job.experience } : {}),
      hiringOrganization: { "@id": ORG_ID },
      ...(location ? { jobLocation: location } : {}),
      ...(remote
        ? {
            jobLocationType: "TELECOMMUTE",
            applicantLocationRequirements: {
              "@type": "Country",
              name: "India",
            },
          }
        : {}),
      directApply: true,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Careers",
          item: `${SITE_URL}/jobs`,
        },
        { "@type": "ListItem", position: 3, name: job.title, item: pageUrl },
      ],
    },
  );
}

export default async function JobPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;

  const job = await getSanityJobBySlug(slug);
  if (!job) notFound();

  const applyEmail = job.applyEmail ?? "careers@talentifi-x.com";
  const applySubject = job.applySubject ?? `Application: ${job.title}`;
  const showHiringCreative = job.slug === "business-development-manager-india";
  const salary = usableSalary(job.salary);

  return (
    <div className="w-full bg-white min-h-screen">
      <JsonLd data={buildJobSchema(job, slug)} />

      {/* Hero */}
      <section className="w-full px-site pt-10 pb-16">
        <div className="max-w-site mx-auto flex flex-col gap-6 ">
          {/* Schema is already in the page's JSON-LD graph, so the visible path only. */}
          <Breadcrumbs
            withSchema={false}
            items={[
              { name: "Home", href: "/" },
              { name: "Careers", href: "/jobs" },
              { name: job.title, href: `/jobs/${slug}` },
            ]}
          />
          {job.badge && (
            <span className="inline-block text-primary font-notch font-bold text-base tracking-widest uppercase border border-primary/30 px-5 py-2 rounded-sm bg-primary/5 w-fit">
              {job.badge}
            </span>
          )}

          <h1 className="text-[36px] sm:text-[52px] md:text-[64px] leading-[1.05] font-bold text-dark font-notch tracking-tight">
            {job.title}
            <span className="text-secondary">.</span>
          </h1>

          {job.publishedAt && Number.isFinite(Date.parse(job.publishedAt)) && (
            <p className="text-sm text-dark/60">
              Posted <time dateTime={job.publishedAt}>{readableDate(job.publishedAt)}</time>
            </p>
          )}

          {/* Quick info strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-dark/70 font-sans text-base border-y border-gray-100 py-5">
            {job.location && (
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                {job.location}
              </span>
            )}
            {job.employmentType && (
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                {job.employmentType}
              </span>
            )}
            {job.experience && (
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                {job.experience}
              </span>
            )}
            {job.department && (
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                {job.department}
              </span>
            )}
            {salary && (
              <span className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-primary" aria-hidden="true" />
                {formatSalary(salary)}
              </span>
            )}
            {job.validThrough && (
              <span className="flex items-center gap-2">
                <CalendarClock className="w-4 h-4 text-primary" aria-hidden="true" />
                Applications close {formatDay(job.validThrough)}
              </span>
            )}
          </div>

          <div>
            <ApplyButton jobTitle={job.title} jobSlug={job.slug} />
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="w-full px-site pb-20">
        <div className="max-w-site mx-auto flex flex-col gap-14">
          {(job.aboutRole || showHiringCreative) && (
            <div className={showHiringCreative ? "grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : undefined}>
              {job.aboutRole && (
                <Block title="About the Role">
                  <Paragraphs text={job.aboutRole} />
                </Block>
              )}
              {showHiringCreative && (
                <Image
                  src="/jobs/business-development-manager-india/business-development-manager-hiring.webp"
                  alt="TalentiFi-X hiring announcement for the hybrid Business Development Manager role in Bengaluru or Hyderabad, India"
                  width={1080}
                  height={1350}
                  sizes="(min-width: 768px) 368px, calc(100vw - 40px)"
                  className="h-auto w-full max-w-[23rem] rounded-lg"
                />
              )}
            </div>
          )}

          {job.responsibilities && job.responsibilities.length > 0 && (
            <Block title="What You'll Do">
              <BulletList items={job.responsibilities} />
            </Block>
          )}

          {job.requirements && job.requirements.length > 0 && (
            <Block title="What We're Looking For">
              <BulletList items={job.requirements} />
            </Block>
          )}

          {job.whoYouAre && (
            <Block title="Who You Are">
              <Paragraphs text={job.whoYouAre} />
            </Block>
          )}

          {(job.whyJoinIntro ||
            (job.whyJoinPoints && job.whyJoinPoints.length > 0)) && (
            <Block title="Why TalentiFi-X">
              {job.whyJoinIntro && <Paragraphs text={job.whyJoinIntro} />}
              {job.whyJoinPoints && job.whyJoinPoints.length > 0 && (
                <div className="mt-4">
                  <p className="text-dark/70 font-sans text-lg leading-relaxed mb-3">
                    What you&apos;ll find here:
                  </p>
                  <BulletList items={job.whyJoinPoints} />
                </div>
              )}
            </Block>
          )}

          {/* Apply footer */}
          <Block title="How do I apply for this role?">
            {job.applyInstructions ? (
              <Paragraphs text={job.applyInstructions} />
            ) : (
              <p className="text-dark/70 font-sans text-lg leading-relaxed">
                Use the application button below or email your updated CV and a
                brief note on why this role is the right fit for you to the address
                shown here.
              </p>
            )}
            <a
              href={`mailto:${applyEmail}?subject=${encodeURIComponent(applySubject)}`}
              className="inline-flex min-h-11 items-center gap-2 text-primary font-bold font-notch text-base mt-2"
            >
              <Mail className="w-5 h-5" />
              {applyEmail}
            </a>
            <p className="text-dark/50 font-sans text-sm mt-4">
              We review every application. If your profile is a strong match,
              our team will reach out within 5 business days.
            </p>
            <div className="mt-6">
              <ApplyButton jobTitle={job.title} jobSlug={job.slug} />
            </div>
          </Block>

          {/* Tag line */}
          <div className="pt-8 border-t border-gray-100 text-center">
            <p className="text-dark/50 font-sans text-sm">
              TalentiFi-X · Human Led · AI Assisted ·{" "}
              <Link
                href="/"
                className="hover:text-primary transition-colors"
              >
                talentifix.com
              </Link>
            </p>
          </div>

          {/* Back to roles */}
          <Link
            href="/jobs"
            className="inline-flex min-h-11 items-center gap-2 text-dark/60 hover:text-primary font-sans text-sm transition-colors w-fit"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to open roles
          </Link>
        </div>
      </section>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[24px] md:text-[32px] font-bold font-notch text-dark leading-tight">
        {title}
        {!/[.?!]$/.test(title) && <span className="text-secondary">.</span>}
      </h2>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

function Paragraphs({ text }: { text: string }) {
  const paras = text.split(/\n\s*\n/).filter(Boolean);
  return (
    <>
      {paras.map((p, i) => (
        <p
          key={i}
          className="text-dark/70 font-sans text-lg leading-relaxed whitespace-pre-line [&:not(:first-child)]:mt-4"
        >
          {p}
        </p>
      ))}
    </>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-3 text-dark/70 font-sans text-lg leading-relaxed"
        >
          <span className="text-primary font-bold shrink-0 mt-0.5">-</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
