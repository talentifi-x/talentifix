import type { Card, Step } from "./content/types";

/**
 * Case studies, shown at /case-studies, on their own pages and in the homepage
 * section. Clients are never named: say the industry only, here and in slugs,
 * image names, comments and commit messages (the repository is public). Every
 * figure comes from the documents supplied on 16 December 2026; do not add
 * numbers that are not in them.
 */
export interface CaseStudy {
  slug: string;
  /** Shown in place of the client's name. */
  industry: string;
  /** What we delivered, under the tile. */
  service: string;
  /** The headline result, beside the industry on tiles and in the page hero. */
  result: { figure: string; text: string };
  /** Name used in share images, structured data, the sitemap and llms.txt. */
  name: string;
  /** <title> without the brand. */
  title: string;
  /** Meta description, 120 to 155 characters. */
  description: string;
  /** The result in a sentence or two: the overview, and llms.txt. */
  summary: string;
  atAGlance: { metric: string; figure: string }[];
  overviewImage: { src: string; alt: string };
  challenge: { intro: string[]; points: string[]; closing?: string };
  challengesImage: { src: string; alt: string };
  approach: { intro: string; steps: Step[] };
  impact: {
    intro: string;
    figures: { value: string; label: string }[];
    table?: { head: string[]; rows: string[][] };
    points: Card[];
  };
  /** Rows of: challenge, what made it hard, how we handled it. */
  solved: string[][];
  retention: string;
  why: { intro: string; points: Card[] };
  published: string;
  updated: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "fintech-high-volume-field-hiring",
    industry: "Fintech",
    service: "High-volume field hiring",
    result: { figure: "5 to 8", text: "joinees a day" },
    name: "Fintech: high-volume field hiring",
    title: "Fintech Case Study: High-Volume Field Hiring",
    description:
      "How TalentiFi-X used field recruiters to deliver 5 to 8 joinees a day for a fintech client, above its minimum of 100 hires a month.",
    summary:
      "TalentiFi-X built a field-recruiting model for a fintech company that delivers 5 to 8 joinees a day, above the client's minimum of 100 hires a month. The result was a signed agreement and an offer of more states to cover.",
    atAGlance: [
      { metric: "Hiring mandate", figure: "Minimum 100 joinees per month" },
      { metric: "Delivery rate", figure: "5 to 8 joinees per day" },
      { metric: "Monthly output", figure: "110 to 208 joinees (22 to 26 working days)" },
      { metric: "Against the mandate", figure: "1.1x to 2.1x the monthly minimum" },
      { metric: "Retention benchmark", figure: "Joinees staying beyond 2 months" },
      { metric: "Business outcome", figure: "Agreement signed; client opening more states to TalentiFi-X" },
    ],
    overviewImage: { src: "/assets/home/cards/service-fintech-cybersecurity.webp", alt: "Payment card and smartphone" },
    challenge: {
      intro: [
        "The client needed at least 100 new joinees every month, month after month. This was a running pipeline, not a one-off hiring drive.",
        "This kind of volume hiring puts pressure on two points: daily consistency and early attrition.",
      ],
      points: [
        "Daily consistency. To reach 100 a month, joinees have to arrive every working day. Lost days are hard to make up at the end of the month.",
        "Early attrition. A hire who leaves within the first few weeks means re-hiring, re-onboarding and lost productivity. The mandate only works if joinees stay.",
      ],
      closing: "So the client measured success on two things: joinees every day, and those joinees still in their roles after two months.",
    },
    challengesImage: { src: "/talent/erp-sap-talent/business-transformation.webp", alt: "Team planning work on a whiteboard" },
    approach: {
      intro:
        "We moved recruitment off job portals and into the field. Dedicated field recruiters meet candidates in person and run the hiring on the ground.",
      steps: [
        { title: "Field recruiters in the client's locations", text: "Recruiters work where the candidates are, so sourcing does not rely on candidates applying online." },
        { title: "Face-to-face screening", text: "Meeting candidates in person lets recruiters judge communication and fit on the spot. It also builds the trust that gets candidates to turn up on joining day." },
        { title: "Clear expectations before submission", text: "Each candidate is told the salary processing date and the growth path in the role before their profile goes to the client." },
        { title: "Daily delivery target", text: "The team tracks joinees every day against a target of 5 to 8, not against a monthly total." },
      ],
    },
    impact: {
      intro:
        "At 5 to 8 joinees a day, TalentiFi-X delivers 110 to 208 joinees a month, which is 10% to 108% above the client's minimum of 100. Even the slowest case, 5 a day over a 22-day month, clears the mandate.",
      figures: [
        { value: "5 to 8", label: "joinees a day" },
        { value: "110 to 208", label: "joinees a month at that rate" },
        { value: "Up to 2.1x", label: "the client's monthly minimum" },
        { value: "2 months", label: "retention benchmark for joinees" },
      ],
      table: {
        head: ["Working days per month", "Joinees at 5 per day", "Joinees at 8 per day", "Against the 100 minimum"],
        rows: [
          ["22 (5-day week)", "110", "176", "1.1x to 1.8x"],
          ["26 (6-day week)", "130", "208", "1.3x to 2.1x"],
        ],
      },
      points: [
        { title: "Commercial outcome", text: "The client signed the agreement with TalentiFi-X." },
        { title: "Expanded mandate", text: "The client is now open to giving us more states to work on. That is a direct vote of confidence in our delivery." },
      ],
    },
    solved: [
      ["Placing candidates every day", "A 100-a-month minimum leaves no room for slow weeks", "Field recruiters source and screen in person every day, against a target of 5 to 8 joinees a day"],
      ["Keeping joinees beyond 2 months", "Early exits in frontline roles force re-hiring and hurt the client's productivity", "Before submission, each candidate is told the salary processing date and the growth path in the role"],
    ],
    retention:
      "Early exits often start with a mismatch between what a candidate expected and what happened. A common one is not knowing when the first salary will be paid. We remove that uncertainty before the candidate's profile is submitted. We also explain how the role can grow, so candidates see a reason to stay past the first few months.",
    why: {
      intro: "TalentiFi-X is built to deliver volume hiring that stays filled, not just hiring that is fast.",
      points: [
        { title: "Ground presence", text: "Our field recruiters reach candidates that portal-only recruiting misses." },
        { title: "Daily delivery discipline", text: "We commit to joinees per day and track against that number, so the monthly minimum is never left to the last week." },
        { title: "Retention starts before submission", text: "Candidates join knowing when they will be paid and where the role can take them, so fewer of them leave early." },
        { title: "Range across verticals", text: "We hire across IT, BFSI, life sciences and pharma, and non-IT roles, so we can expand with a client as its needs change." },
      ],
    },
    published: "2026-12-16",
    updated: "2026-12-16",
  },
  {
    slug: "financial-services-bulk-hiring",
    industry: "Financial Services",
    service: "Bulk hiring that turns up for training",
    result: { figure: "40x", text: "growth in branch coverage" },
    name: "Financial services: bulk hiring that turns up for training",
    title: "Financial Services Case Study: Bulk Hiring",
    description:
      "How full vetting before shortlisting fixed training no-shows for a financial services client and grew our mandate from 1 branch to 40.",
    summary:
      "TalentiFi-X fixed a financial services company's training no-show problem by fully vetting every candidate before shortlisting. That reliability grew the partnership from 1 branch to 40.",
    atAGlance: [
      { metric: "Problem before TalentiFi-X", figure: "Only 5% of shortlisted candidates in bulk drives attended training" },
      { metric: "Our model", figure: "100% vetting of every candidate before shortlisting" },
      { metric: "Turnaround", figure: "Batches of at least 20 candidates within 5 business days" },
      { metric: "Branch coverage", figure: "1 branch at the start, 40 branches now (40x)" },
      { metric: "Retention lever", figure: "Clear salary and role growth path for joinees who complete 6 months" },
      { metric: "Business outcome", figure: "Agreement signed; access expanded to 40 branches" },
    ],
    overviewImage: { src: "/talent/data-analytics-talent/decision-intelligence.webp", alt: "Colleagues reviewing charts in a meeting" },
    challenge: {
      intro: ["In the client's bulk hiring drives, only 5% of shortlisted candidates turned up for the training session."],
      points: [
        "For every 100 candidates shortlisted, just 5 reached training.",
        "At that rate, filling one training batch of 20 would take about 400 shortlisted candidates.",
        "That wastes a great deal of interviewing, coordination and trainer time.",
        "Planned batches start under-filled.",
      ],
    },
    challengesImage: { src: "/assets/home/story-waiting-desk.webp", alt: "Tall stack of papers on an office desk" },
    approach: {
      intro:
        "We vet 100% of candidates before they reach the shortlist. The goal is not only that a candidate is hired, but that they attend training.",
      steps: [
        { title: "Full vetting of every profile", text: "Each candidate is checked for fit and for genuine intent to join before being shortlisted." },
        { title: "Commitment to training confirmed upfront", text: "Candidates are briefed on the training session and confirm they will attend before their names go to the client." },
        { title: "Career growth explained at the start", text: "Each candidate hears how salary and position grow after 6 months in the role, which gives them a reason to show up and stay." },
        { title: "Fixed turnaround", text: "Each bulk requirement of at least 20 candidates is delivered within 5 business days." },
      ],
    },
    impact: {
      intro: "The client expanded our mandate from 1 branch to 40, a 40-fold increase in coverage after the agreement was signed.",
      figures: [
        { value: "1 to 40", label: "branches covered since we started" },
        { value: "100%", label: "of candidates vetted before shortlisting" },
        { value: "20+", label: "candidates in every batch" },
        { value: "5 days", label: "in business days, to deliver a batch" },
      ],
      points: [
        { title: "Commercial outcome", text: "The client signed the agreement with TalentiFi-X." },
        { title: "Branch expansion", text: "We started with 1 branch and now have access to 40." },
        { title: "Delivery standard", text: "Every bulk requirement is at least 20 candidates within 5 business days." },
        { title: "Training attendance", text: "Full vetting replaced a 5% show-up rate." },
      ],
    },
    solved: [
      ["Getting shortlisted candidates to attend training", "Only 5% attended before, so each training batch needed a very large shortlist", "100% vetting, with attendance at training confirmed before shortlisting"],
      ["Delivering volume quickly", "Batches of at least 20 candidates within 5 business days", "A repeatable vetting process run across branches"],
    ],
    retention:
      "We explain career growth to every candidate before they join: how their salary and position can move up once they complete 6 months. This gives candidates a clear milestone to work toward and a reason to stay past the early months.",
    why: {
      intro: "TalentiFi-X measures success by who turns up and stays, not by how many profiles are sent.",
      points: [
        { title: "Quality over volume", text: "Full vetting means fewer, stronger shortlists and far less waste in interviews and training." },
        { title: "Speed at scale", text: "Batches of 20 or more in 5 business days, so training calendars can be planned with confidence." },
        { title: "Built to scale across branches", text: "One process, repeated reliably, took us from 1 branch to 40." },
        { title: "Retention built into hiring", text: "Candidates join with a clear picture of their 6-month growth path." },
      ],
    },
    published: "2026-12-16",
    updated: "2026-12-16",
  },
  {
    slug: "banking-bulk-hiring",
    industry: "Banking",
    service: "Bulk hiring at 3 days' notice",
    result: { figure: "20", text: "hires in 3 business days" },
    name: "Banking: bulk hiring at 3 days' notice",
    title: "Banking Case Study: Bulk Hiring in 3 Days",
    description:
      "How a standing pipeline of pre-screened candidates lets TalentiFi-X deliver 20 hires within 3 business days for a banking client.",
    summary:
      "TalentiFi-X keeps a ready pipeline of fully screened candidates for a bank, so it can deliver 20 hires within 3 business days whenever a bulk need comes up.",
    atAGlance: [
      { metric: "Client need", figure: "Bulk hiring at 3 days' notice" },
      { metric: "Turnaround", figure: "20 candidates within 3 business days (about 7 per business day)" },
      { metric: "Our model", figure: "A standing pipeline of candidates pre-screened against the bank's full checklist" },
      { metric: "Key screening bars", figure: "CIBIL score above 750; candidates on notice periods of up to 3 months" },
      { metric: "Retention lever", figure: "Candidates told about internal job postings (IJPs) open to them after probation" },
      { metric: "Outcome", figure: "Quality and volume delivered on every bulk requirement given to us" },
    ],
    overviewImage: { src: "/talent/cybersecurity-talent/security-business.webp", alt: "Business team reviewing reports at a table" },
    challenge: {
      intro: ["The bank needed bulk hires on just 3 days' notice: 20 candidates within 3 business days, each time a requirement opened."],
      points: [
        "A conventional hiring cycle cannot fit that window.",
        "Sourcing, screening, credit checks and interviews usually take weeks.",
        "Many suitable candidates are also serving notice periods of up to 3 months, which is about 30 times longer than the turnaround the bank needed.",
      ],
    },
    challengesImage: { src: "/talent/ai-machine-learning-talent/human-layer.webp", alt: "Two people comparing plans beside a laptop" },
    approach: {
      intro:
        "We do the screening before the requirement arrives. TalentiFi-X always keeps candidates in the pipeline who are fully screened and meet every item on the bank's checklist.",
      steps: [
        { title: "Always-on sourcing", text: "We keep sourcing for the bank's recurring roles between bulk requirements, not only when one opens." },
        { title: "Full checklist screening upfront", text: "Each pipeline candidate is checked against all of the bank's criteria in advance, including a CIBIL score above 750." },
        { title: "Ready to submit on day one", text: "When a bulk need comes in, we send candidates who are already qualified, so the 3 days go to interviews and offers, not sourcing." },
        { title: "Growth path shared at the start", text: "Candidates learn about the IJPs open to them after probation before they join." },
      ],
    },
    impact: {
      intro: "On every bulk requirement the bank gave us, TalentiFi-X onboarded the full volume needed, to the required quality.",
      figures: [
        { value: "3 days", label: "business-day turnaround" },
        { value: "20", label: "hires for each bulk requirement" },
        { value: "About 7", label: "candidates each business day" },
        { value: "Above 750", label: "CIBIL score for every candidate" },
      ],
      points: [
        { title: "Speed", text: "20 candidates within 3 business days, about 7 a day." },
        { title: "Consistency", text: "Quality and quantity were met every time a bulk requirement was given." },
        { title: "Compliance", text: "Every candidate submitted met the full checklist, including a CIBIL score above 750." },
      ],
    },
    solved: [
      ["Long notice periods", "Many candidates were serving up to 3 months' notice, against a 3-day hiring window", "A standing pipeline built ahead of demand, so candidates are ready when the requirement opens"],
      ["CIBIL score above 750", "The credit bar removes many otherwise suitable candidates", "CIBIL is checked as part of upfront screening, so only eligible candidates enter the pipeline"],
      ["Turnaround of 3 business days", "No time to source from scratch", "Candidates are fully screened against the checklist before the requirement arrives"],
    ],
    retention:
      "Before they join, we explain the internal job postings (IJPs) that open up to candidates once they complete probation. Knowing there is a route to move up or across inside the bank gives new hires a reason to stay through probation and beyond.",
    why: {
      intro: "TalentiFi-X is ready before the client asks, which is what short-notice bulk hiring needs.",
      points: [
        { title: "Pipeline, not scramble", text: "A standing bench of pre-screened candidates turns a 3-day deadline from a risk into a routine." },
        { title: "Banking-grade screening", text: "We screen to BFSI standards, including credit history (CIBIL above 750), before a profile reaches the client." },
        { title: "Quality and quantity together", text: "The bank got both on every bulk requirement, with no trade-off between speed and fit." },
        { title: "Retention built in", text: "Candidates join knowing about the internal growth routes open to them after probation." },
      ],
    },
    published: "2026-12-16",
    updated: "2026-12-16",
  },
];

export const caseStudyPath = (study: CaseStudy) => `/case-studies/${study.slug}`;

export const caseStudyBySlug = (slug: string) => CASE_STUDIES.find((study) => study.slug === slug);
