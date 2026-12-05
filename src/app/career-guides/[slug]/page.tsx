import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { slugsUnder, visiblePageByPath } from "@data/content";
import { ContentPageView } from "@components/content/ContentPageView";
import { contentMetadata, postsForPage } from "@lib/contentPage";
import { pageShareImage } from "@lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Related article titles come from Sanity; refresh them hourly.
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return slugsUnder("/career-guides");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = visiblePageByPath(`/career-guides/${(await params).slug}`);
  // Each guide has its own share image (./opengraph-image.tsx).
  return page ? contentMetadata(page, { image: pageShareImage(page.path, page.h1) }) : {};
}

/** A career guide for candidates: interview questions or how to enter a role. */
export default async function CareerGuidePage({ params }: Props) {
  const page = visiblePageByPath(`/career-guides/${(await params).slug}`);
  if (!page) notFound();
  return <ContentPageView page={page} posts={await postsForPage(page)} />;
}
