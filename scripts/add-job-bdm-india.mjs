import { createClient } from "next-sanity";

const slug = "business-development-manager-india";
const publishedId = `job-${slug}`;
const draftId = `drafts.${publishedId}`;
const fourteenDays = 14 * 24 * 60 * 60 * 1000;

const job = {
  _type: "job",
  title: "Business Development Manager, Staffing Solutions",
  slug: { _type: "slug", current: slug },
  badge: "Now Hiring",
  isOpen: true,
  location: "Bengaluru / Hyderabad, India",
  employmentType: "Hybrid | Full-time",
  experience: "3 to 6 years of experience",
  department: "Staffing Solutions",
  applyEmail: "careers@talentifi-x.com",
  applySubject: "Sales - India Market",
  applyInstructions: 'Send your resume along with a brief note on your relevant achievements to careers@talentifi-x.com with the subject "Sales - India Market".',
  aboutRole: `TalentiFi-X is looking for a Business Development Manager to own and grow our India market.

We're looking for someone who understands the Indian technology hiring ecosystem, knows how to build meaningful client relationships and has the drive to turn business opportunities into long-term partnerships.

This isn't just about generating leads. It's about building a market.`,
  responsibilities: [
    "Acquiring new clients across India's IT, product and GCC ecosystem.",
    "Building and managing a strong sales pipeline.",
    "Leading discovery conversations and presenting staffing solutions.",
    "Negotiating and closing business opportunities.",
    "Growing existing accounts through repeat business and upselling.",
  ],
  requirements: [
    "3 to 6 years of B2B sales experience, preferably in staffing, recruitment or professional services.",
    "Understanding of India's technology hiring market and GCC landscape.",
    "Strong client relationship, communication and negotiation skills.",
    "Experience working with CRM platforms and LinkedIn Sales Navigator.",
  ],
  whyJoinIntro: `A competitive base salary, uncapped commission, ownership of the India market and the opportunity to grow with an AI-focused staffing firm.

If you're someone who enjoys building relationships, closing meaningful business and taking ownership of growth, we'd like to hear from you.`,
  metaDescription:
    "Own and grow TalentiFi-X's India market as a Business Development Manager in staffing solutions. Hybrid, full-time in Bengaluru or Hyderabad.",
};

function postingDates() {
  const now = Date.now();
  return {
    publishedAt: new Date(now).toISOString(),
    validThrough: new Date(now + fourteenDays).toISOString(),
  };
}

function report(action, id, { publishedAt, validThrough }) {
  console.log(`${action} ${id}`);
  console.log(`Job page: /jobs/${slug}`);
  console.log(`datePosted (publishedAt): ${publishedAt}`);
  console.log(`validThrough: ${validThrough}`);
}

async function main(args) {
  const [mode] = args;
  if (args.length > 1 || (mode && !["--draft", "--publish"].includes(mode))) {
    console.error("Usage: node --env-file=.env.local scripts/add-job-bdm-india.mjs [--draft|--publish]");
    process.exitCode = 1;
    return;
  }
  if (!mode) {
    report("Dry run for", draftId, postingDates());
    return;
  }

  const {
    NEXT_PUBLIC_SANITY_PROJECT_ID: projectId,
    NEXT_PUBLIC_SANITY_DATASET: dataset,
    SANITY_API_TOKEN: token,
  } = process.env;
  if (!projectId || !dataset || !token) {
    console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_API_TOKEN in .env.local.");
    process.exitCode = 1;
    return;
  }

  const client = createClient({
    projectId,
    dataset,
    token,
    apiVersion: "2026-03-09",
    useCdn: false,
    perspective: "raw",
  });

  const existing = await client.getDocument(publishedId);
  if (existing) {
    console.error(`A published document already exists at ${publishedId}. Its posting dates are preserved.`);
    process.exitCode = 1;
    return;
  }

  if (mode === "--draft") {
    const draft = await client.createIfNotExists({ ...job, _id: draftId, ...postingDates() });
    report("Draft ready at", draft._id, draft);
    return;
  }

  const draft = await client.getDocument(draftId);
  if (!draft || draft._type !== "job" || draft.slug?.current !== slug || draft.isOpen === false) {
    console.error(`An open job draft with the expected slug is required at ${draftId}.`);
    process.exitCode = 1;
    return;
  }

  // Publish the reviewed draft and start its window in one transaction.
  const content = Object.fromEntries(Object.entries(draft).filter(([key]) => !key.startsWith("_")));
  const dates = postingDates();
  await client.transaction()
    .patch(draftId, (patch) => patch.ifRevisionId(draft._rev).set(dates))
    .create({ ...content, _id: publishedId, _type: "job", ...dates })
    .delete(draftId)
    .commit();
  report("Published", publishedId, dates);
}

main(process.argv.slice(2)).catch((error) => {
  const status = Number.isInteger(error?.statusCode) ? ` (HTTP ${error.statusCode})` : "";
  console.error(`Sanity job operation failed${status}.`);
  process.exitCode = 1;
});
