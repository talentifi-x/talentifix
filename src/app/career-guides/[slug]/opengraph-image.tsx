import { slugsUnder, visiblePageByPath } from "@data/content";
import { SHARE_IMAGE_SIZE } from "@lib/seo";
import { renderShareImage } from "@lib/shareImage";

/** Each career guide's own share image: its headline instead of the site default. */
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return slugsUnder("/career-guides");
}

export default async function CareerGuideShareImage({ params }: { params: Promise<{ slug: string }> }) {
  const page = visiblePageByPath(`/career-guides/${(await params).slug}`);
  return renderShareImage({
    headline: page?.h1 ?? "Career guides for technology professionals",
    subline: "Interview questions, model answers and career paths.",
  });
}
