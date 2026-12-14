import { cache } from "react";
import { isLocalJobPreview } from "@lib/localJobPreview";
import { client } from "./client";

export interface SanityPost {
  title: string;
  slug: string;
  publishedAt: string;
  category: string;
  author?: string;
  readTime: string;
  introduction: string;
  image: string | null;
  imageAlt?: string | null;
  tags?: string[] | null;
}

export interface SanityPostFull extends SanityPost {
  body: unknown[];
  faq: { question: string; answer: string }[];
  /** Editor-set date of the last real content change; never Sanity's _updatedAt. */
  lastUpdated?: string;
  shareImage?: string | null;
  shareImageAlt?: string | null;
  noindex?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  /** Shows the founder's "with insights from" line and expert card. */
  founderInsights?: boolean;
  /**
   * The studio "Published" toggle. Deliberately NOT filtered out of the
   * single-post query - the page needs to tell "hidden" (404) apart from
   * "Sanity unreachable" (fall back to static data). `undefined` on posts
   * created before the field existed, which counts as published.
   */
  published?: boolean;
}

/** Slug plus last-modified stamp, for accurate `<lastmod>` in the sitemap. */
export interface SanitySitemapEntry {
  slug: string;
  updatedAt?: string;
}

/**
 * Posts are visible unless the toggle is explicitly off. Using `!= false`
 * rather than `== true` means the posts that predate the field stay live
 * without needing a backfill.
 */
const VISIBLE = `_type == "post" && published != false`;

export async function getAllSanityPosts(): Promise<SanityPost[]> {
  return client.fetch(
    `*[${VISIBLE}] | order(publishedAt desc) {
      title,
      "slug": slug.current,
      publishedAt,
      category,
      author,
      tags,
      readTime,
      introduction,
      // Sanity serves an image under any readable name added after its URL, so the
      // file name Google sees describes the post instead of the asset hash.
      "image": mainImage.asset->url + "/" + slug.current + "." + mainImage.asset->extension,
      "imageAlt": mainImage.alt
    }`,
  );
}

export async function getAllSanityPostSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(`*[${VISIBLE}] { "slug": slug.current }`);
}

/**
 * Kept separate from `getAllSanityPostSlugs` because `generateStaticParams`
 * rejects any key that is not a route param.
 *
 * `<lastmod>` is the editor-set content date, not `_updatedAt`: Sanity bumps
 * `_updatedAt` on every save (a typo fix, an SEO field), and a lastmod that
 * moves without real changes teaches Google to ignore it. Posts marked
 * "Hide from Google" stay on the site but leave the sitemap.
 */
export async function getSanityPostSitemapEntries(): Promise<
  SanitySitemapEntry[]
> {
  return client.fetch(
    `*[${VISIBLE} && noindex != true] { "slug": slug.current, "updatedAt": coalesce(lastUpdated, publishedAt) }`,
  );
}

export async function getSanityPostBySlug(
  slug: string,
): Promise<SanityPostFull | null> {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      published,
      title,
      "slug": slug.current,
      publishedAt,
      category,
      author,
      founderInsights,
      tags,
      readTime,
      introduction,
      "image": mainImage.asset->url + "/" + slug.current + "." + mainImage.asset->extension,
      "imageAlt": mainImage.alt,
      "shareImage": shareImage.asset->url,
      "shareImageAlt": shareImage.alt,
      noindex,
      "body": body[] {
        ...,
        _type == "image" => { "asset": asset->{url} }
      },
      faq,
      metaTitle,
      metaDescription,
      lastUpdated
    }`,
    { slug },
  );
}

export interface SanityJob {
  title: string;
  slug: string;
  badge?: string;
  location?: string;
  employmentType?: string;
  experience?: string;
  department?: string;
  publishedAt?: string;
}

export interface SanityJobFull extends SanityJob {
  applyEmail?: string;
  applySubject?: string;
  applyInstructions?: string;
  aboutRole?: string;
  responsibilities?: string[];
  requirements?: string[];
  whoYouAre?: string;
  whyJoinIntro?: string;
  whyJoinPoints?: string[];
  metaTitle?: string;
  metaDescription?: string;
  /** Real closing date only; never inferred. */
  validThrough?: string;
  salary?: JobSalary;
}

export interface JobSalary {
  min?: number;
  max?: number;
  currency?: string;
  /** schema.org unitText: YEAR, MONTH or HOUR. */
  unit?: string;
}

// Compare at request time. A missing closing date keeps an open role visible.
const OPEN_JOB = `_type == "job" && isOpen != false &&
  coalesce(dateTime(validThrough) > dateTime($now), true)`;

function jobClient(preview: boolean) {
  if (!preview || !isLocalJobPreview()) return client;

  const token = process.env.SANITY_API_TOKEN;
  if (!token) throw new Error("SANITY_API_TOKEN is required for local job preview");
  return client.withConfig({ perspective: "drafts", token });
}

export async function getAllSanityJobs(preview = false): Promise<SanityJob[]> {
  return jobClient(preview).fetch(
    `*[${OPEN_JOB}] | order(publishedAt desc) {
      title,
      "slug": slug.current,
      badge,
      location,
      employmentType,
      experience,
      department,
      publishedAt
    }`,
    { now: new Date().toISOString() },
    { cache: "no-store" },
  );
}

/** Slug plus last-modified stamp, for accurate `<lastmod>` in the sitemap. */
export async function getSanityJobSitemapEntries(): Promise<
  SanitySitemapEntry[]
> {
  return client.fetch(
    `*[${OPEN_JOB}] { "slug": slug.current, "updatedAt": _updatedAt }`,
    { now: new Date().toISOString() },
    { cache: "no-store" },
  );
}

// Share the lookup and cutoff between the page and its metadata on each request.
export const getSanityJobBySlug = cache(async (slug: string): Promise<SanityJobFull | null> => {
  return jobClient(true).fetch(
    `*[${OPEN_JOB} && slug.current == $slug][0] {
      title,
      "slug": slug.current,
      badge,
      location,
      employmentType,
      experience,
      department,
      applyEmail,
      applySubject,
      applyInstructions,
      publishedAt,
      aboutRole,
      responsibilities,
      requirements,
      whoYouAre,
      whyJoinIntro,
      whyJoinPoints,
      metaTitle,
      metaDescription,
      validThrough,
      salary
    }`,
    { slug, now: new Date().toISOString() },
    { cache: "no-store" },
  );
});
