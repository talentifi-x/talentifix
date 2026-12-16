import { SHARE_IMAGE_SIZE } from "@lib/seo";
import { renderShareImage } from "@lib/shareImage";

/** The case studies page's own share image. */
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default async function CaseStudiesShareImage() {
  return renderShareImage({
    headline: "Client case studies",
    subline: "Bulk and volume hiring in fintech, financial services and banking.",
  });
}
