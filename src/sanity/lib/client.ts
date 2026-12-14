import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

// Public reads always use the published perspective and need no token.
//
// useCdn is off so titles, descriptions and the sitemap are read fresh: Sanity's
// CDN can serve a stale copy for a while after publishing, and that copy would
// then be cached again by ISR. The pages' own revalidate window already limits
// how often Sanity is called. Stega (visual-editing markers) stays off so no
// hidden characters leak into titles or structured data.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  perspective: "published",
  useCdn: false,
  stega: false,
});
