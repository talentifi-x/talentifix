import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { assertValidContent, visiblePageByPath } from "@data/content";
import { ContentPageView } from "@components/content/ContentPageView";
import { contentMetadata, postsForPage } from "@lib/contentPage";
import { pageShareImage } from "@lib/seo";

const PATH = "/career-guides";

// Related article titles come from Sanity; refresh them hourly.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const page = visiblePageByPath(PATH);
  return page ? contentMetadata(page, { image: pageShareImage(page.path, page.h1) }) : {};
}

/** The career guides hub: interview question and career path guides for candidates. */
export default async function CareerGuidesPage() {
  assertValidContent();
  const page = visiblePageByPath(PATH);
  if (!page) notFound();
  return <ContentPageView page={page} posts={await postsForPage(page)} />;
}
