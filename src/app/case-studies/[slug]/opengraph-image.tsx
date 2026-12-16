import { CASE_STUDIES, caseStudyBySlug } from "@data/caseStudies";
import { SHARE_IMAGE_SIZE } from "@lib/seo";
import { renderShareImage } from "@lib/shareImage";

/** Each case study's own share image: its headline instead of the site default. */
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export default async function CaseStudyShareImage({ params }: { params: Promise<{ slug: string }> }) {
  const study = caseStudyBySlug((await params).slug);
  return renderShareImage({
    headline: study?.name ?? "Client case study",
    subline: "Client case study. Human led. AI assisted.",
  });
}
