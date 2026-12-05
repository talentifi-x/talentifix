import { visiblePageByPath } from "@data/content";
import { SHARE_IMAGE_SIZE } from "@lib/seo";
import { renderShareImage } from "@lib/shareImage";

/** The career guides hub's own share image. */
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default async function CareerGuidesShareImage() {
  return renderShareImage({
    headline: visiblePageByPath("/career-guides")?.h1 ?? "Career guides for technology professionals",
    subline: "Interview questions, model answers and career paths.",
  });
}
