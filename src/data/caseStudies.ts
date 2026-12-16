import type { Card, Step } from "./content/types";

/**
 * Client case studies, shown at /case-studies, on their own pages and in the
 * homepage section. Every figure comes from the case study documents supplied by
 * TalentiFi-X on 16 December 2026; do not add numbers that are not in them.
 */
export interface CaseStudy {
  slug: string;
  client: string;
  /** Logo in /public/clients; without one the client's name is set in type. */
  logo?: {
    src: string;
    width: number;
    height: number;
    /** Blank pixels on the left of the file at this width, pulled out so the mark lines up with the text. */
    blankLeft?: number;
  };
  /** Page headline and card title. */
  h1: string;
  /** <title> without the brand. */
  title: string;
  /** Meta description, 120 to 155 characters. */
  description: string;
  /** The result in a sentence or two: hero copy. */
  summary: string;
  /** One line for cards and llms.txt. */
  cardText: string;
  /** Headline figures; the first one leads the cards. */
  stats: { value: string; label: string }[];
  atAGlance: { metric: string; figure: string }[];
  challenge: { paragraphs: string[]; points?: Card[]; closing?: string };
  approach: { intro: string; steps: Step[] };
  impact: { intro: string; table?: { head: string[]; rows: string[][] }; points: Card[] };
  solved: string[][];
  why: { intro: string; points: Card[] };
  retention: string;
  published: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "paytm-high-volume-field-hiring",
    client: "Paytm",
    logo: { src: "/clients/Paytm.svg", width: 132, height: 42 },
    h1: "Paytm: high-volume field hiring",
    title: "Paytm Case Study: High-Volume Field Hiring",
    description:
      "How TalentiFi-X used field recruiters to deliver 5 to 8 joinees a day for Paytm, above its minimum of 100 hires a month, and earned a wider mandate.",
    summary:
      "TalentiFi-X built a field-recruiting model for Paytm that delivers 5 to 8 joinees a day, above Paytm's minimum of 100 hires a month. The result was a signed agreement and an offer of more states to cover.",
    cardText: "A field-recruiting model that beats a minimum of 100 hires a month, and led to an offer of more states to cover.",
    stats: [
      { value: "5 to 8", label: "joinees a day" },
      { value: "110 to 208", label: "joinees a month at that rate, against a minimum of 100" },
      { value: "2 months", label: "retention benchmark: joinees staying beyond this point" },
    ],
    atAGlance: [
      { metric: "Hiring mandate", figure: "Minimum 100 joinees per month" },
      { metric: "Delivery rate", figure: "5 to 8 joinees per day" },
      { metric: "Monthly output", figure: "110 to 208 joinees (22 to 26 working days)" },
      { metric: "Against the mandate", figure: "1.1x to 2.1x the monthly minimum" },
      { metric: "Retention benchmark", figure: "Joinees staying beyond 2 months" },
      { metric: "Business outcome", figure: "Agreement signed; Paytm opening more states to TalentiFi-X" },
    ],
    challenge: {
      paragraphs: [
        "Paytm needed at least 100 new joinees every month, month after month. This was a running pipeline, not a one-off hiring drive.",
        "This kind of volume hiring puts pressure on two points: daily consistency and early attrition.",
      ],
      points: [
        { title: "Daily consistency", text: "To reach 100 a month, joinees have to arrive every working day. Lost days are hard to make up at the end of the month." },
        { title: "Early attrition", text: "A hire who leaves within the first few weeks means re-hiring, re-onboarding and lost productivity. The mandate only works if joinees stay." },
      ],
      closing: "So Paytm measured success on two things: joinees every day, and those joinees still in their roles after two months.",
    },
    approach: {
      intro: "We moved recruitment off job portals and into the field. Dedicated field recruiters meet candidates in person and run the hiring on the ground.",
      steps: [
        { title: "Field recruiters in the client's locations", text: "Recruiters work where the candidates are, so sourcing does not rely on candidates applying online." },
        { title: "Face-to-face screening", text: "Meeting candidates in person lets recruiters judge communication and fit on the spot. It also builds the trust that gets candidates to turn up on joining day." },
        { title: "Clear expectations before submission", text: "Each candidate is told the salary processing date and the growth path in the role before their profile goes to Paytm." },
        { title: "Daily delivery target", text: "The team tracks joinees every day against a target of 5 to 8, not against a monthly total." },
      ],
    },
    impact: {
      intro:
        "At 5 to 8 joinees a day, TalentiFi-X delivers 110 to 208 joinees a month, which is 10% to 108% above Paytm's minimum of 100. Even the slowest case, 5 a day over a 22-day month, clears the mandate.",
      table: {
        head: ["Working days per month", "Joinees at 5 per day", "Joinees at 8 per day", "Against the 100 minimum"],
        rows: [
          ["22 (5-day week)", "110", "176", "1.1x to 1.8x"],
          ["26 (6-day week)", "130", "208", "1.3x to 2.1x"],
        ],
      },
      points: [
        { title: "Commercial outcome", text: "Paytm signed the agreement with TalentiFi-X." },
        { title: "Expanded mandate", text: "Paytm is now open to giving us more states to work on. That is a direct vote of confidence in our delivery." },
      ],
    },
    solved: [
      ["Placing candidates every day", "A 100-a-month minimum leaves no room for slow weeks", "Field recruiters source and screen in person every day, against a target of 5 to 8 joinees a day"],
      ["Keeping joinees beyond 2 months", "Early exits in frontline roles force re-hiring and hurt the client's productivity", "Before submission, each candidate is told the salary processing date and the growth path in the role"],
    ],
    why: {
      intro: "TalentiFi-X is built to deliver volume hiring that stays filled, not just hiring that is fast.",
      points: [
        { title: "Ground presence", text: "Our field recruiters reach candidates that portal-only recruiting misses." },
        { title: "Daily delivery discipline", text: "We commit to joinees per day and track against that number, so the monthly minimum is never left to the last week." },
        { title: "Retention starts before submission", text: "Candidates join knowing when they will be paid and where the role can take them, so fewer of them leave early." },
        { title: "Range across verticals", text: "We hire across IT, BFSI, life sciences and pharma, and non-IT roles, so we can expand with a client as its needs change." },
      ],
    },
    retention:
      "Early exits often start with a mismatch between what a candidate expected and what happened. A common one is not knowing when the first salary will be paid. We remove that uncertainty before the candidate's profile is submitted. We also explain how the role can grow, so candidates see a reason to stay past the first few months.",
    published: "2026-12-16",
  },
  {
    slug: "l-and-t-finance-bulk-hiring",
    client: "L&T Finance",
    logo: { src: "/clients/LTFinance.webp", width: 160, height: 37, blankLeft: 13 },
    h1: "L&T Finance: bulk hiring that turns up for training",
    title: "L&T Finance Case Study: Bulk Hiring That Turns Up",
    description:
      "How full vetting before shortlisting fixed training no-shows in L&T Finance's bulk hiring drives and grew TalentiFi-X's mandate from 1 branch to 40.",
    summary:
      "TalentiFi-X fixed L&T Finance's training no-show problem by fully vetting every candidate before shortlisting. That reliability grew the partnership from 1 branch to 40.",
    cardText: "Full vetting before shortlisting fixed training no-shows and grew the partnership from 1 branch to 40.",
    stats: [
      { value: "1 to 40", label: "branches covered since we started" },
      { value: "100%", label: "of candidates vetted before shortlisting" },
      { value: "5 days", label: "business days to deliver a batch of at least 20" },
    ],
    atAGlance: [
      { metric: "Problem before TalentiFi-X", figure: "Only 5% of shortlisted candidates in bulk drives attended training" },
      { metric: "Our model", figure: "100% vetting of every candidate before shortlisting" },
      { metric: "Turnaround", figure: "Batches of at least 20 candidates within 5 business days" },
      { metric: "Branch coverage", figure: "1 branch at the start, 40 branches now (40x)" },
      { metric: "Retention lever", figure: "Clear salary and role growth path for joinees who complete 6 months" },
      { metric: "Business outcome", figure: "Agreement signed; access expanded to 40 branches" },
    ],
    challenge: {
      paragraphs: [
        "In L&T Finance's bulk hiring drives, only 5% of shortlisted candidates turned up for the training session. For every 100 candidates shortlisted, just 5 reached training.",
        "At that rate, filling one training batch of 20 would take about 400 shortlisted candidates. That wastes a great deal of interviewing, coordination and trainer time, and planned batches start under-filled.",
      ],
    },
    approach: {
      intro: "We vet 100% of candidates before they reach the shortlist. The goal is not only that a candidate is hired, but that they attend training.",
      steps: [
        { title: "Full vetting of every profile", text: "Each candidate is checked for fit and for genuine intent to join before being shortlisted." },
        { title: "Commitment to training confirmed upfront", text: "Candidates are briefed on the training session and confirm they will attend before their names go to L&T Finance." },
        { title: "Career growth explained at the start", text: "Each candidate hears how salary and position grow after 6 months in the role, which gives them a reason to show up and stay." },
        { title: "Fixed turnaround", text: "Each bulk requirement of at least 20 candidates is delivered within 5 business days." },
      ],
    },
    impact: {
      intro: "L&T Finance expanded our mandate from 1 branch to 40, a 40-fold increase in coverage after the agreement was signed.",
      points: [
        { title: "Commercial outcome", text: "L&T Finance signed the agreement with TalentiFi-X." },
        { title: "Branch expansion", text: "We started with 1 branch and now have access to 40." },
        { title: "Delivery standard", text: "Every bulk requirement is at least 20 candidates within 5 business days." },
      ],
    },
    solved: [
      ["Getting shortlisted candidates to attend training", "Only 5% attended before, so each training batch needed a very large shortlist", "100% vetting, with attendance at training confirmed before shortlisting"],
      ["Delivering volume quickly", "Batches of at least 20 candidates within 5 business days", "A repeatable vetting process run across branches"],
    ],
    why: {
      intro: "TalentiFi-X measures success by who turns up and stays, not by how many profiles are sent.",
      points: [
        { title: "Quality over volume", text: "Full vetting means fewer, stronger shortlists and far less waste in interviews and training." },
        { title: "Speed at scale", text: "Batches of 20 or more in 5 business days, so training calendars can be planned with confidence." },
        { title: "Built to scale across branches", text: "One process, repeated reliably, took us from 1 branch to 40." },
        { title: "Retention built into hiring", text: "Candidates join with a clear picture of their 6-month growth path." },
      ],
    },
    retention:
      "We explain career growth to every candidate before they join: how their salary and position can move up once they complete 6 months. This gives candidates a clear milestone to work toward and a reason to stay past the early months.",
    published: "2026-12-16",
  },
  {
    slug: "equitas-small-finance-bank-bulk-hiring",
    client: "Equitas Small Finance Bank",
    logo: { src: "/clients/Equitas.webp", width: 152, height: 47 },
    h1: "Equitas Small Finance Bank: bulk hiring at 3 days' notice",
    title: "Equitas Case Study: Bulk Hiring in 3 Days",
    description:
      "How a standing pipeline of pre-screened candidates lets TalentiFi-X deliver 20 hires within 3 business days for Equitas Small Finance Bank.",
    summary:
      "TalentiFi-X keeps a ready pipeline of fully screened candidates for Equitas, so it can deliver 20 hires within 3 business days whenever a bulk need comes up.",
    cardText: "A ready pipeline of fully screened candidates delivers 20 hires within 3 business days, each time a bulk need comes up.",
    stats: [
      { value: "3 days", label: "business days to deliver 20 hires" },
      { value: "About 7", label: "candidates per business day on each bulk requirement" },
      { value: "Above 750", label: "CIBIL score for every candidate submitted" },
    ],
    atAGlance: [
      { metric: "Client need", figure: "Bulk hiring at 3 days' notice" },
      { metric: "Turnaround", figure: "20 candidates within 3 business days (about 7 per business day)" },
      { metric: "Our model", figure: "A standing pipeline of candidates pre-screened against Equitas's full checklist" },
      { metric: "Key screening bars", figure: "CIBIL score above 750; candidates on notice periods of up to 3 months" },
      { metric: "Retention lever", figure: "Candidates told about internal job postings (IJPs) open to them after probation" },
      { metric: "Outcome", figure: "Quality and volume delivered on every bulk requirement given to us" },
    ],
    challenge: {
      paragraphs: [
        "Equitas needed bulk hires on just 3 days' notice: 20 candidates within 3 business days, each time a requirement opened.",
        "A conventional hiring cycle cannot fit that window. Sourcing, screening, credit checks and interviews usually take weeks. Many suitable candidates are also serving notice periods of up to 3 months, which is about 30 times longer than the turnaround Equitas needed.",
      ],
    },
    approach: {
      intro: "We do the screening before the requirement arrives. TalentiFi-X always keeps candidates in the pipeline who are fully screened and meet every item on Equitas's checklist.",
      steps: [
        { title: "Always-on sourcing", text: "We keep sourcing for Equitas's recurring roles between bulk requirements, not only when one opens." },
        { title: "Full checklist screening upfront", text: "Each pipeline candidate is checked against all of Equitas's criteria in advance, including a CIBIL score above 750." },
        { title: "Ready to submit on day one", text: "When a bulk need comes in, we send candidates who are already qualified, so the 3 days go to interviews and offers, not sourcing." },
        { title: "Growth path shared at the start", text: "Candidates learn about the IJPs open to them after probation before they join." },
      ],
    },
    impact: {
      intro: "On every bulk requirement Equitas gave us, TalentiFi-X onboarded the full volume needed, to the required quality.",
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
    why: {
      intro: "TalentiFi-X is ready before the client asks, which is what short-notice bulk hiring needs.",
      points: [
        { title: "Pipeline, not scramble", text: "A standing bench of pre-screened candidates turns a 3-day deadline from a risk into a routine." },
        { title: "Banking-grade screening", text: "We screen to BFSI standards, including credit history (CIBIL above 750), before a profile reaches the client." },
        { title: "Quality and quantity together", text: "Equitas got both on every bulk requirement, with no trade-off between speed and fit." },
        { title: "Retention built in", text: "Candidates join knowing about the internal growth routes open to them after probation." },
      ],
    },
    retention:
      "Before they join, we explain the internal job postings (IJPs) that open up to candidates once they complete probation. Knowing there is a route to move up or across inside Equitas gives new hires a reason to stay through probation and beyond.",
    published: "2026-12-16",
  },
];

export const caseStudyPath = (study: CaseStudy) => `/case-studies/${study.slug}`;

export const caseStudyBySlug = (slug: string) => CASE_STUDIES.find((study) => study.slug === slug);
