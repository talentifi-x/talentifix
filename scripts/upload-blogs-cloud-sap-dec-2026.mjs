/**
 * Upload four December 2026 posts to Sanity, published, with their hero images:
 *   1. How to Hire DevOps and Cloud Engineers in 2026
 *   2. How to Build a Cloud Migration Team
 *   3. How to Staff an SAP S/4HANA Migration
 *   4. How to Hire SAP Consultants in 2026
 *
 * Source: the four web-team briefs dated 20 Nov 2026, published as written.
 * Changes from the briefs:
 * - US spelling to match the site (program, optimize, authorizations, centers).
 * - Plain ASCII: "3 to 5" for "3-5" style ranges, straight quotes, no arrows.
 * - Meta titles lose "| TalentiFi-X": the site adds the brand when it fits.
 * - The answer-first intro paragraph is the post introduction; the rest of the
 *   intro opens the body. The FAQ goes in the FAQ field, which renders the
 *   FAQ section and FAQPage schema, so the body has no FAQ heading.
 * - Links to pages that do not exist were pointed at the closest live page:
 *   /services/contract-staffing -> /solutions#temporary-staffing and
 *   /services/data-analytics-staffing -> /talent/data-analytics-talent.
 * - Source names became links (SAPinsider, ERP Today, Computer Weekly).
 * - Image alt text describes the photo instead of repeating the headline.
 *
 * Usage (Node 20+ required):
 *   node --env-file=.env.local scripts/upload-blogs-cloud-sap-dec-2026.mjs --dry-run
 *   node --env-file=.env.local scripts/upload-blogs-cloud-sap-dec-2026.mjs
 *   node --env-file=.env.local scripts/upload-blogs-cloud-sap-dec-2026.mjs --update [--only <slug>]
 *   node --env-file=.env.local scripts/upload-blogs-cloud-sap-dec-2026.mjs --link-contract-guide
 *
 * --update patches only body, FAQ, read time and hero image, so studio edits to
 * other fields are kept. --link-contract-guide adds the S/4HANA guide link to
 * the "Enterprise Applications" bullet of /blog/contract-staffing-india-guide.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
// next-sanity re-exports the client; @sanity/client is not resolvable under pnpm.
import { createClient } from "next-sanity";

const DRY_RUN = process.argv.includes("--dry-run");
const UPDATE = process.argv.includes("--update");
const LINK_CONTRACT_GUIDE = process.argv.includes("--link-contract-guide");
const onlyIndex = process.argv.indexOf("--only");
const ONLY = onlyIndex > -1 ? process.argv[onlyIndex + 1] : null;

const imagePath = (slug) =>
  fileURLToPath(new URL(`../Blogs/images/talentifix-blog-${slug}.webp`, import.meta.url));

// ---------------------------------------------------------------------------
// Portable Text helpers
// ---------------------------------------------------------------------------

let keyCounter = 0;
const k = () => `k${(++keyCounter).toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** A block from mixed parts: a string is plain text, { b } is bold, { a, href } is a link. */
const block = (style, parts, list) => {
  const markDefs = [];
  const children = parts.map((part) => {
    if (typeof part === "string") return { _type: "span", _key: k(), text: part, marks: [] };
    if (part.href) {
      const key = k();
      markDefs.push({ _type: "link", _key: key, href: part.href });
      return { _type: "span", _key: k(), text: part.a, marks: [key] };
    }
    return { _type: "span", _key: k(), text: part.b, marks: ["strong"] };
  });
  return { _type: "block", _key: k(), style, markDefs, children, ...(list ? { listItem: list, level: 1 } : {}) };
};

const p = (...parts) => block("normal", parts);
const h2 = (text) => block("h2", [text]);
const li = (...parts) => block("normal", parts, "bullet");
/** First row is the header; the site renders it as a real <table>. */
const table = (rows) => ({
  _type: "table",
  _key: k(),
  rows: rows.map((cells) => ({ _type: "tableRow", _key: k(), cells })),
});
const faqList = (pairs) => pairs.map(([question, answer]) => ({ _key: k(), _type: "faqItem", question, answer }));

const L = {
  cloudTalent: "/talent/cloud-devops-talent",
  cloudStaffing: "/services/cloud-devops-staffing",
  cyberTalent: "/talent/cybersecurity-talent",
  dataEngTalent: "/talent/data-engineering-cloud-analytics",
  dataTalent: "/talent/data-analytics-talent",
  erpTalent: "/talent/erp-sap-talent",
  erpStaffing: "/services/erp-sap-staffing",
  qaStaffing: "/services/automation-testing-qa-staffing",
  contract: "/solutions#temporary-staffing",
  devopsPost: "/blog/how-to-hire-devops-and-cloud-engineers",
  migrationPost: "/blog/how-to-build-a-cloud-migration-team",
  s4Post: "/blog/sap-s4hana-migration-staffing-guide",
  sapPost: "/blog/how-to-hire-sap-consultants",
  agencyPost: "/blog/how-to-choose-it-staffing-agency-usa",
  contractIndiaPost: "/blog/contract-staffing-india-guide",
  gccPost: "/blog/india-gcc-talent-capability-challenge",
  financePost: "/blog/what-signal-looks-like-senior-finance-hiring-india",
};

const SAP_SOURCES = [
  li({ a: "SAPinsider, \"SAP Support Deadlines: 2027, 2030 and 2033\"", href: "https://sapinsider.org/blogs/sap-support-deadlines-2027-2030-2033/" }),
  li({ a: "ERP Today, \"What ERP Support Deadlines Actually Mean for Companies\"", href: "https://erp.today/erp-support-deadlines-sap-oracle-microsoft/" }),
  li({ a: "Computer Weekly, \"SAP gives ECC users a five-year reprieve\"", href: "https://www.computerweekly.com/news/252477873/SAP-gives-ECC-user-a-five-year-reprieve" }),
];

// ---------------------------------------------------------------------------
// 1. How to Hire DevOps and Cloud Engineers
// ---------------------------------------------------------------------------

const devops = {
  title: "How to Hire DevOps and Cloud Engineers in 2026: Skills, Interview Questions and Red Flags",
  slug: "how-to-hire-devops-and-cloud-engineers",
  category: "Tech Hiring",
  tags: ["DevOps hiring", "Cloud engineer hiring", "Technical interviews", "Hiring models"],
  publishedAt: "2026-12-03T09:30:00.000Z",
  metaTitle: "How to Hire DevOps & Cloud Engineers (2026)",
  metaDescription:
    "How to hire DevOps and cloud engineers: roles explained, skills to test, interview questions, red flags and hiring models for teams in India and the USA.",
  imageAlt:
    "Hiring manager and DevOps engineer at an office table with a CI/CD pipeline dashboard on a laptop and an infrastructure sketch",
  introduction:
    "To hire a DevOps or cloud engineer, start by defining what the person will own: a migration, a platform, production reliability or cloud costs. Then choose the right role and level, test for systems they have actually run rather than certifications, use scenario-based interview questions and pick a hiring model that fits the timeline. This guide walks through each step.",
  body: [
    p(
      "Cloud and DevOps engineers decide how fast your teams ship and how well your systems hold up when something breaks. That makes hiring the right ",
      { a: "Cloud & DevOps talent", href: L.cloudTalent },
      " one of the most important decisions a technology team makes, and certifications alone won't tell you who can do the job.",
    ),

    h2("Key takeaways"),
    li("Define what the engineer will own before you write the job description."),
    li("Cloud engineers, DevOps engineers, SREs and platform engineers do different jobs."),
    li("Test for production experience: systems run, incidents handled and automation built."),
    li("Certifications show knowledge, not the ability to run production systems."),
    li("Use contract engineers for migrations and builds, and permanent hires for your core platform team."),

    h2("What does a DevOps engineer do?"),
    p(
      "A DevOps engineer automates how software is built, tested and released, so teams can ship small changes often and safely. They build CI/CD pipelines, manage infrastructure as code, work with containers and Kubernetes, and set up monitoring so problems are caught early.",
    ),
    p(
      "A cloud engineer focuses on building and running workloads on platforms such as AWS, Microsoft Azure or Google Cloud. In many teams the two roles overlap, which is why it pays to be clear about what you need.",
    ),

    h2("Cloud and DevOps Roles Explained"),
    table([
      ["Role", "Main job", "Hire when you need to..."],
      ["Cloud engineer", "Build and run workloads on AWS, Azure or Google Cloud", "Move or run applications in the cloud"],
      ["DevOps engineer", "Automate build, test and release with CI/CD and infrastructure as code", "Ship faster and more safely"],
      ["Site reliability engineer (SRE)", "Keep production reliable through observability and incident response", "Reduce outages and firefighting"],
      ["Platform engineer", "Build internal developer platforms and self-service tools", "Help many product teams deploy without waiting"],
      ["Cloud architect", "Design secure, scalable multi-cloud and hybrid cloud environments", "Plan a migration or a new platform"],
      ["Cloud security / DevSecOps engineer", "Secure cloud environments and build security into pipelines", "Close security gaps in the cloud"],
    ]),
    p(
      "See all the ",
      { a: "cloud and DevOps roles we hire", href: L.cloudTalent },
      ". Security-first roles overlap with ",
      { a: "cybersecurity talent", href: L.cyberTalent },
      ", and cloud data platforms need ",
      { a: "data engineering & cloud analytics talent", href: L.dataEngTalent },
      ".",
    ),

    h2("Step 1: Define What the Engineer Will Own"),
    p(
      "The most common mistake is hiring for a tool list instead of an outcome. Write one sentence on what the person must achieve in their first six months, for example \"move our three core applications to AWS\" or \"cut deployment time from two days to two hours\".",
    ),
    p(
      "That outcome tells you which role you need. A migration needs a cloud architect and cloud engineers. Slow releases need a DevOps engineer. Constant outages need an SRE. If you are planning a move to the cloud, read ",
      { a: "how to build a cloud migration team", href: L.migrationPost },
      ".",
    ),

    h2("Step 2: Choose the Right Level"),
    p("Titles vary between companies, so hire against what each level should be able to do:"),
    table([
      ["Level", "What they should be able to do"],
      ["Engineer (2 to 4 years)", "Run and improve existing pipelines and environments with guidance"],
      ["Senior engineer (5 to 8 years)", "Own a platform or service end to end, lead incident response, design automation"],
      ["Lead / staff engineer", "Set standards across teams, design architecture and mentor engineers"],
      ["Cloud architect", "Design cloud and hybrid environments for security, scale and cost"],
      ["Head of cloud / platform", "Own cloud strategy, budgets and teams"],
    ]),
    p(
      "Our Cloud & DevOps Talent page shows ",
      { a: "what good looks like at each level", href: L.cloudTalent },
      " in more detail.",
    ),

    h2("Step 3: Skills to Test in 2026"),
    table([
      ["Skill area", "What to look for"],
      ["Cloud platforms", "Hands-on production work on AWS, Azure or Google Cloud, including networking, identity and storage"],
      ["Infrastructure as code", "Terraform, CloudFormation, Bicep or Pulumi, written and maintained by the candidate"],
      ["Containers", "Kubernetes and Docker in production, not just tutorials"],
      ["CI/CD", "Pipelines they built with tools such as GitHub Actions, GitLab CI, Jenkins or Argo CD"],
      ["Observability", "Monitoring, logging and alerting with tools such as Prometheus, Grafana or Datadog"],
      ["Security", "Cloud IAM, secrets management and security checks in pipelines"],
      ["Cost awareness", "Understanding of FinOps and how design choices affect the cloud bill"],
    ]),

    h2("Step 4: Interview Questions That Reveal Real Experience"),
    p("Tool lists are easy to copy. These questions show what a candidate has actually done:"),
    li("Walk me through the largest production environment you ran. What were you on call for?"),
    li("Tell me about an outage you handled. How did you find the cause, and what did you change after?"),
    li("Which pipeline or platform did you build from scratch? Why did you design it that way?"),
    li("Show me how you would structure Terraform for three environments."),
    li("How did you reduce cloud costs in a past role?"),
    li("How do you build security checks into a CI/CD pipeline?"),
    li("What would you automate first when joining a team that deploys manually?"),
    li("How do you decide between a managed cloud service and running something yourself?"),
    p(
      { b: "What good answers sound like: " },
      "Specific systems, real numbers (traffic, deployment frequency, cost saved), clear ownership (\"I built...\", \"I led...\") and honest lessons from incidents. Answers that stay at tool names are a warning sign.",
    ),

    h2("Step 5: Red Flags When Hiring DevOps and Cloud Engineers"),
    li("Lists many tools but can't explain how they fit together in one system."),
    li("Has only deployed to environments someone else built."),
    li("Has never been on call or handled a production incident."),
    li("Treats security and cost as someone else's job."),
    li("Relies on certifications instead of real examples."),
    li("Can't explain technical choices to non-engineers."),

    h2("Step 6: Choose the Right Hiring Model"),
    table([
      ["Model", "Best for"],
      ["Contract", "Cloud migrations, platform builds, peak workloads"],
      ["Contract-to-hire", "Senior cloud architects and DevOps leaders you want to see in action first"],
      ["Permanent", "Core platform, SRE and cloud teams you will build around"],
      ["Executive search", "Heads of cloud, platform and infrastructure"],
    ]),
    p(
      "Many teams combine models: ",
      { a: "contract staffing", href: L.contract },
      " for a migration, then permanent hires for the team that runs the platform. See how each model works on our ",
      { a: "Cloud & DevOps staffing", href: L.cloudStaffing },
      " page.",
    ),

    h2("Hiring Cloud and DevOps Engineers in India vs the USA"),
    p(
      "The skills you test are the same in both countries. What changes is the set-up around the hire: pay levels, notice periods (often longer in India) and working hours.",
    ),
    p(
      "Many U.S. companies keep cloud architecture and leadership in the U.S. and build DevOps, SRE and platform teams in India. With teams in both time zones, production can be covered around the clock without one team carrying every overnight call.",
    ),

    h2("How TalentiFi-X Helps You Hire Cloud and DevOps Engineers"),
    p(
      "TalentiFi-X helps companies in the USA and India hire cloud engineers, DevOps engineers, SREs, platform engineers, cloud architects and cloud security specialists. Our AI screens 10,000+ profiles against each brief, recruiters who understand cloud approve every finalist, and you receive 3 to 5 finalists per role, with an average time to fill of 12 days.",
    ),
    li({ a: "Hire cloud & DevOps talent with TalentiFi-X", href: L.cloudTalent }, ": see the roles we hire"),
    li({ a: "Cloud & DevOps staffing services", href: L.cloudStaffing }, ": staff a migration, a platform build or a full team"),

    p(
      "Hiring DevOps and cloud engineers well starts with the outcome, not the tool list. Define what the person will own, hire the role and level that outcome needs, test for real production experience and match the hiring model to the work. If you'd like a shortlist of engineers who have run systems like yours, ",
      { a: "TalentiFi-X", href: "/" },
      " can help.",
    ),
  ],
  faq: faqList([
    [
      "How do I hire a good DevOps engineer?",
      "Define what the engineer will own, then test for production experience: pipelines built, environments run and incidents handled. Use scenario questions instead of tool quizzes. TalentiFi-X sends 3 to 5 recruiter-approved DevOps engineers per role, with an average time to fill of 12 days.",
    ],
    [
      "How do I hire cloud technology professionals?",
      "Start with the cloud platform, the systems they will run and the outcome you need. Then assess real production work, not certifications alone. TalentiFi-X helps companies in the USA and India hire cloud engineers, architects and DevOps specialists.",
    ],
    [
      "What is the difference between a DevOps engineer and a cloud engineer?",
      "A cloud engineer builds and runs workloads on a cloud platform such as AWS or Azure. A DevOps engineer automates how software is built, tested and released. Many roles combine both, so define the outcome before you hire.",
    ],
    [
      "What skills should a DevOps engineer have in 2026?",
      "A strong DevOps engineer in 2026 knows CI/CD, infrastructure as code such as Terraform, containers and Kubernetes, at least one major cloud platform, observability tools, and security and cost basics, backed by real systems they have run.",
    ],
    [
      "Are AWS or Azure certifications enough to hire a cloud engineer?",
      "No. Certifications show knowledge, but not whether someone has run production systems. Ask about real environments, incidents and automation. TalentiFi-X assesses all three before shortlisting.",
    ],
    [
      "Should I hire DevOps engineers on contract or permanently?",
      "Hire on contract for migrations, platform builds and peak workloads. Hire permanently for the core platform and SRE team. Contract-to-hire suits senior cloud architects and DevOps leaders you want to see in action first.",
    ],
    [
      "Can I hire cloud and DevOps engineers in India for a U.S. team?",
      "Yes. Many U.S. companies build DevOps, SRE and platform teams in India while keeping architecture and leadership in the U.S. TalentiFi-X has offices in the USA and India and supports cloud and DevOps talent hiring for U.S. teams.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 2. How to Build a Cloud Migration Team
// ---------------------------------------------------------------------------

const migration = {
  title: "How to Build a Cloud Migration Team: Roles, Phases and Staffing Models (2026 Guide)",
  slug: "how-to-build-a-cloud-migration-team",
  category: "Modern Staffing",
  tags: ["Cloud migration", "Cloud & DevOps staffing", "Team planning", "Contract staffing"],
  publishedAt: "2026-12-03T09:20:00.000Z",
  metaTitle: "How to Build a Cloud Migration Team (2026)",
  metaDescription:
    "How to build a cloud migration team: the roles you need in each phase, how big the team should be, and when to use contract or permanent hires.",
  imageAlt:
    "Team placing sticky notes in phase columns on a glass board to plan a cloud migration roadmap in an office",
  introduction:
    "To build a cloud migration team, start with a cloud architect and a migration lead to plan the move, add cloud engineers, DevOps engineers and testers for the migration waves, bring in security and SRE skills before go-live, and keep a smaller permanent team to run and optimize the cloud afterwards. Use contract engineers for the peak and permanent hires for what stays.",
  body: [
    p(
      "Most cloud migrations don't stall because of the technology. They stall because the right people aren't in place at the right time. This guide shows which roles you need in each phase, how to size the team, and how to mix contract and permanent hires. It is written for leaders planning ",
      { a: "Cloud & DevOps staffing", href: L.cloudStaffing },
      " in the USA and India.",
    ),

    h2("Key takeaways"),
    li("Start with a cloud architect and a migration lead before hiring engineers."),
    li("Staff by phase: assess, plan, migrate, optimize. Each needs different people."),
    li("The migration waves are the staffing peak: that's where contract engineers help most."),
    li("Bring security, testing and SRE skills in early, not at go-live."),
    li("Keep knowledge in-house with contract-to-hire and permanent hires for the run team."),

    h2("What is a cloud migration team?"),
    p(
      "A cloud migration team is the group of people who plan and carry out the move of applications, data and infrastructure from on-premises systems, or another cloud, to a cloud platform such as AWS, Microsoft Azure or Google Cloud.",
    ),
    p(
      "It usually combines architects, cloud and DevOps engineers, security, testing and project leadership. Some members are needed only during the migration; others stay to run the new environment.",
    ),

    h2("Step 1: Choose Your Migration Approach"),
    table([
      ["Approach", "What it means", "Skills you need most"],
      ["Rehost (lift and shift)", "Move applications as they are", "Cloud engineers, infrastructure and networking skills"],
      ["Replatform", "Move with small changes, such as managed databases", "Cloud engineers, DevOps engineers, database specialists"],
      ["Refactor", "Re-architect applications for the cloud", "Cloud architects, software engineers, DevOps and platform engineers"],
      ["Retire or replace", "Switch off or replace with SaaS", "Architects, business analysts, data migration specialists"],
    ]),
    p("Most migrations mix approaches across applications, so the team needs to cover more than one."),

    h2("Step 2: Staff the Migration Phase by Phase"),
    table([
      ["Phase", "What happens", "Who you need"],
      ["Assess", "Inventory applications, dependencies and costs", "Cloud architect, migration lead, business analyst"],
      ["Plan and design", "Target architecture, landing zone, security model", "Cloud architect, security architect, network engineer"],
      ["Build the foundation", "Accounts, networking, identity, CI/CD and infrastructure as code", "Cloud engineers, DevOps engineers, platform engineer"],
      ["Migrate in waves", "Move applications and data, test and cut over", "Cloud and DevOps engineers, data migration, testers, application owners"],
      ["Stabilize", "Monitoring, incident response, performance tuning", "SREs, observability engineer, support engineers"],
      ["Optimize and run", "Cost control, automation, ongoing improvement", "Permanent platform team, FinOps specialist"],
    ]),
    p(
      "The biggest staffing peak is usually the migration waves, when building, moving and testing run in parallel. That is where flexible ",
      { a: "cloud migration teams by phase", href: L.cloudStaffing },
      " help most.",
    ),

    h2("The Core Roles in a Cloud Migration Team"),
    li({ b: "Cloud architect: " }, "designs the target environment, landing zone and migration approach."),
    li({ b: "Migration lead / program manager: " }, "owns the plan, waves, risks and stakeholders."),
    li({ b: "Cloud engineers: " }, "build and move workloads on AWS, Azure or Google Cloud."),
    li({ b: "DevOps engineers: " }, "automate infrastructure as code and CI/CD for the new environment."),
    li({ b: "Platform engineer: " }, "builds shared tools so product teams can deploy on their own."),
    li({ b: "Cloud security engineer: " }, "sets up identity, access, encryption and security monitoring."),
    li({ b: "Testers / QA: " }, "prove each application works after it moves."),
    li({ b: "SRE: " }, "keeps the new environment reliable after cutover."),
    p(
      "See the ",
      { a: "cloud and DevOps roles we hire", href: L.cloudTalent },
      " and our guide on ",
      { a: "how to hire DevOps and cloud engineers", href: L.devopsPost },
      ". For test automation during migration waves, see ",
      { a: "automation testing & QA staffing", href: L.qaStaffing },
      "; for security-heavy migrations, see ",
      { a: "cybersecurity talent", href: L.cyberTalent },
      ".",
    ),

    h2("How big should a cloud migration team be?"),
    p(
      "There is no single number. Team size depends on how many applications you are moving, the approach for each and the timeline. A small migration may need a cloud architect, two or three cloud and DevOps engineers and a tester. A large program may run several wave teams in parallel, each with its own engineers and testers, under one architecture and security function.",
    ),
    p("Plan the team with the migration plan, not after it, and size the peak around the migration waves."),

    h2("Step 3: Mix Contract, Contract-to-Hire and Permanent Hires"),
    table([
      ["Model", "Use it for"],
      ["Contract cloud engineers", "Foundation build, migration waves, testing and cutover"],
      ["Contract-to-hire", "Senior cloud architects and DevOps leaders who may stay to run the platform"],
      ["Permanent hires", "The platform, SRE and FinOps team that runs the cloud long term"],
      ["Executive search", "Head of cloud or platform to own the new environment"],
    ]),
    p(
      "This mix gives you capacity for the peak and keeps knowledge in-house afterwards. See how ",
      { a: "contract staffing", href: L.contract },
      " works.",
    ),

    h2("Step 4: Choose a Reliable Staffing Partner"),
    p("When you need a team for cloud migration and DevOps engineering, look for a staffing partner that:"),
    li("Understands cloud platforms well enough to assess real production experience."),
    li("Can staff several roles at once, so the team starts together."),
    li("Offers contract, contract-to-hire and permanent options."),
    li("Can hire in the locations you need, such as the USA and India."),
    li("Is clear about pricing and what happens if someone isn't the right fit."),
    p("Read ", { a: "how to choose an IT staffing agency in the USA", href: L.agencyPost }, " for a full checklist."),

    h2("Running Migration Teams Across the USA and India"),
    p(
      "Many cloud migrations now run with distributed teams. A common model keeps the cloud architect, migration lead and application owners close to the business in the U.S., while cloud engineers, DevOps engineers, testers and SREs work from India.",
    ),
    p(
      "This set-up has two benefits. Migration work can continue across time zones, so waves move faster, and after cutover the run team can cover production around the clock. The key is clear ownership: one architecture and security function, shared runbooks and planned handovers between locations.",
    ),
    p("TalentiFi-X has offices in the USA and India and can staff both sides of a distributed migration team."),

    h2("Common Cloud Migration Staffing Mistakes"),
    li("Hiring engineers before the architecture and landing zone are designed."),
    li("Leaving security until just before go-live."),
    li("Under-staffing testing during migration waves."),
    li("Letting all migration knowledge leave with contractors."),
    li("Forgetting the run team: someone has to own the cloud after the migration ends."),

    h2("Checklist Before You Staff Your Migration"),
    li("Agree the migration approach for each application."),
    li("Map roles to each phase: assess, plan, build, migrate, stabilize, run."),
    li("Size the peak around the migration waves."),
    li("Decide which roles are contract, contract-to-hire or permanent."),
    li("Plan knowledge transfer to the run team before cutover."),

    h2("How TalentiFi-X Staffs Cloud Migrations"),
    p(
      "TalentiFi-X provides Cloud & DevOps staffing in the USA and India: cloud architects, cloud and DevOps engineers, platform engineers, SREs and cloud security specialists, on contract, contract-to-hire or permanent terms. We can staff a whole migration team so it starts together. Our AI screens 10,000+ profiles per brief, recruiters who understand cloud approve every finalist, and you receive 3 to 5 finalists per role.",
    ),
    li({ a: "Staff your cloud migration with TalentiFi-X", href: L.cloudStaffing }),
    li({ a: "See the cloud roles we hire", href: L.cloudTalent }),

    p(
      "A cloud migration is as much a people project as a technology one. Choose the approach, staff by phase, size the peak around the migration waves and keep knowledge in-house for the run. If you need a cloud migration team that can start together, ",
      { a: "TalentiFi-X", href: "/" },
      " can help.",
    ),
  ],
  faq: faqList([
    [
      "How do you build a cloud migration team?",
      "Start with a cloud architect and a migration lead, add cloud engineers, DevOps engineers and testers for the migration waves, bring in security and SRE skills before go-live, and keep a permanent team to run the cloud. TalentiFi-X staffs each phase in the USA and India.",
    ],
    [
      "Where can I find reliable teams for cloud migration and DevOps engineering?",
      "Use a staffing partner that understands cloud, can staff several roles at once and offers flexible hiring models. TalentiFi-X staffs cloud migration teams with architects, cloud and DevOps engineers, on contract for the migration, with the option to keep people permanently.",
    ],
    [
      "What roles are needed for a cloud migration?",
      "Most cloud migrations need a cloud architect, a migration lead, cloud engineers, DevOps engineers, a cloud security engineer, testers and, after cutover, SREs and a platform team. Large programs add data migration and FinOps specialists.",
    ],
    [
      "Should I use contract engineers for a cloud migration?",
      "Yes, for the peak. Contract cloud and DevOps engineers suit the foundation build and migration waves. Use contract-to-hire or permanent hires for the people who will run the cloud afterwards, so knowledge stays in the business.",
    ],
    [
      "Can I hire senior cloud architects on contract-to-hire?",
      "Yes. TalentiFi-X offers contract-to-hire for senior cloud architects and DevOps leaders, so you can see their work during the migration before making the role permanent.",
    ],
    [
      "How long does it take to staff a cloud migration team?",
      "It depends on the number of roles and the skills needed. TalentiFi-X's average time to fill a role is 12 days, with 3 to 5 vetted finalists per role, and it can staff several roles in parallel.",
    ],
    [
      "What is the most common cloud migration staffing mistake?",
      "The most common mistake is hiring engineers before the architecture and landing zone are designed. Others are leaving security too late, under-staffing testing and not planning who will run the cloud after the migration.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 3. How to Staff an SAP S/4HANA Migration
// ---------------------------------------------------------------------------

const s4hana = {
  title: "How to Staff an SAP S/4HANA Migration: Roles, Phases and Hiring Models (2026 Guide)",
  slug: "sap-s4hana-migration-staffing-guide",
  category: "Modern Staffing",
  tags: ["SAP S/4HANA", "ERP staffing", "Implementation partners", "Contract staffing"],
  publishedAt: "2026-12-03T09:00:00.000Z",
  metaTitle: "How to Staff an SAP S/4HANA Migration",
  metaDescription:
    "How to staff an SAP S/4HANA migration: team roles by phase, greenfield vs brownfield, staffing firm vs implementation partner, and contract vs permanent.",
  imageAlt:
    "Program team at a meeting table reviewing a phased S/4HANA migration roadmap chart with role cards grouped by phase",
  introduction:
    "To staff an SAP S/4HANA migration, choose your migration approach first, then build the team phase by phase: architects and functional leads to design, functional, technical, integration and data migration consultants to build and test, cutover and Basis specialists to go live, and a permanent team to run the system. Use contract talent for peaks and permanent hires for what stays.",
  body: [
    p(
      "Most S/4HANA programs don't struggle because of the software. They struggle because the right people aren't in place at the right time. This guide shows how to plan the team, when to use a staffing firm or an implementation partner, and how to mix contract and permanent hires. It is written for leaders planning ",
      { a: "ERP & SAP staffing", href: L.erpStaffing },
      " in the USA and India.",
    ),

    h2("Key takeaways"),
    li("SAP's mainstream maintenance for SAP ECC ends at the end of 2027, with paid extended maintenance to 2030."),
    li("Your migration approach (greenfield, brownfield or selective) decides which skills you need most."),
    li("Staff by phase: different people matter in design, build, go-live and run."),
    li("Implementation partners deliver the project; staffing firms fill skill gaps and build your in-house team. Many programs use both."),
    li("Use contract consultants for the build and permanent hires for the team that runs SAP."),

    h2("Why are so many companies migrating to SAP S/4HANA now?"),
    p(
      "SAP's mainstream maintenance for SAP ERP 6.0 (SAP ECC) and other Business Suite 7 core applications ends at the end of 2027. Customers can choose paid extended maintenance from 2028 to the end of 2030, and SAP also offers a private-edition transition option that runs to 2033 for customers who move to SAP ERP, private edition.",
    ),
    p(
      "ECC keeps running after 2027, but SAP covers less and the customer carries more of the risk. With large programs often taking years, many enterprises are starting now, which is why experienced S/4HANA talent is in such demand.",
    ),

    h2("Step 1: Choose Your Migration Approach"),
    table([
      ["Approach", "What it means", "Skills you need most"],
      ["Greenfield (new implementation)", "A fresh S/4HANA system with redesigned processes", "Solution architects, functional consultants with process design experience, change management"],
      ["Brownfield (system conversion)", "The existing ECC system converted to S/4HANA", "Technical consultants, SAP Basis, ABAP developers for custom code remediation, testers"],
      ["Selective data transition", "A new system with selected historical data and processes moved across", "Data migration specialists, integration specialists, functional leads"],
    ]),
    p("The approach also changes the team size and timeline, so agree it before you start hiring."),

    h2("Step 2: Staff the Program Phase by Phase"),
    p("Most SAP programs follow the SAP Activate phases. Each phase needs a different mix of people:"),
    table([
      ["Phase", "What happens", "Who you need"],
      ["Discover", "Business case, scope and approach", "SAP solution architect, program manager, business leads"],
      ["Prepare", "Plan, team set-up, system access", "Program manager, SAP Basis, PMO"],
      ["Explore", "Fit-to-standard workshops and design", "Functional leads per module, solution architect, integration architect"],
      ["Realize", "Build, configure, migrate data, test", "Functional and technical consultants, ABAP and BTP developers, data migration and integration specialists, testers"],
      ["Deploy", "Cutover, go-live, hypercare", "Cutover manager, Basis, support consultants, trainers"],
      ["Run", "Support and improvement", "Permanent SAP team, application management support"],
    ]),
    p(
      "The biggest staffing peak is usually the Realize phase, when build, data migration and testing run at the same time. That is where flexible, contract-based ",
      { a: "S/4HANA staffing for each phase", href: L.erpStaffing },
      " helps most.",
    ),

    h2("The Core Roles in an S/4HANA Migration Team"),
    li({ b: "SAP solution architect: " }, "owns the end-to-end design across modules and systems."),
    li({ b: "Functional consultants: " }, "finance (FI/CO), supply chain (MM, SD, EWM), manufacturing (PP, QM, PM) and HR (SuccessFactors)."),
    li({ b: "Technical consultants: " }, "ABAP developers for custom code, SAP BTP and Fiori developers for extensions and user interfaces."),
    li({ b: "Integration specialists: " }, "connect S/4HANA with other systems through SAP Integration Suite (CPI) or PI/PO."),
    li({ b: "Data migration specialists: " }, "cleanse, map, load and reconcile data."),
    li({ b: "SAP Basis and security: " }, "run the systems, manage roles, authorizations and compliance."),
    li({ b: "Testers and cutover managers: " }, "prove the system works and plan the go-live weekend."),
    li({ b: "Program manager and change lead: " }, "keep scope, budget and people on track."),
    p(
      "See the ",
      { a: "SAP roles we hire", href: L.erpTalent },
      " and our guide on ",
      { a: "how to hire SAP consultants", href: L.sapPost },
      ". Reporting on the new system often needs ",
      { a: "data analytics staffing", href: L.dataTalent },
      ", and S/4HANA on cloud infrastructure needs ",
      { a: "cloud & DevOps staffing", href: L.cloudStaffing },
      ".",
    ),

    h2("SAP staffing firm vs SAP implementation partner: what's the difference?"),
    p(
      "An SAP implementation partner delivers the whole project under its own methodology and takes responsibility for the outcome. An SAP staffing firm supplies individual consultants or teams who work under your direction, or alongside your partner.",
    ),
    table([
      ["", "Implementation partner", "Staffing firm"],
      ["What you get", "A delivered project", "Consultants and teams"],
      ["Who directs the work", "The partner", "You, or your partner"],
      ["Commercial model", "Project or fixed-price contract", "Contract rates or placement fees"],
      ["Best for", "Owning end-to-end delivery", "Filling skill gaps, adding capacity, building your in-house team"],
      ["Knowledge after go-live", "Often leaves with the partner", "Stays if you convert or hire permanently"],
    ]),
    p(
      "Many enterprises use both: an implementation partner to lead delivery, and a staffing firm to fill scarce roles, add capacity in the Realize phase and build the permanent team that will run SAP after go-live.",
    ),

    h2("Step 3: Mix Contract, Contract-to-Hire and Permanent Hires"),
    table([
      ["Model", "Use it for"],
      ["Contract SAP consultants", "Explore and Realize peaks, data migration, testing and cutover"],
      ["Contract-to-hire", "Consultants who should move from the project into long-term support"],
      ["Permanent hires", "SAP product owners, Basis, support and the run team"],
      ["Executive search", "ERP program directors and SAP practice heads"],
    ]),
    p(
      "This mix keeps knowledge in the business after go-live. See how ",
      { a: "contract staffing", href: L.contract },
      " works, and our guide to ",
      { a: "contract staffing in India", href: L.contractIndiaPost },
      ".",
    ),

    h2("Step 4: Plan Onsite and Offshore Teams"),
    p(
      "Most global S/4HANA programs combine onsite and offshore teams. Architects, functional leads and change managers usually sit close to business users, while technical, integration, data migration, testing and support teams often work from India.",
    ),
    p(
      "Many enterprises now build SAP centers of excellence inside their Global Capability Centers in India, so the run team stays in-house after go-live. Read more in the ",
      { a: "India GCC talent capability challenge", href: L.gccPost },
      ".",
    ),

    h2("Common S/4HANA Staffing Mistakes"),
    li("Hiring for module names without checking S/4HANA project experience."),
    li("Under-staffing data migration, which often becomes the critical path."),
    li("Bringing testers and cutover specialists in too late."),
    li("Letting all project knowledge leave with contractors or the partner after go-live."),
    li("Starting hiring after the design is signed off, instead of planning the team with the plan."),

    h2("Checklist Before You Staff Your Migration"),
    li("Agree the migration approach: greenfield, brownfield or selective."),
    li("List modules, integrations and data volumes in scope."),
    li("Map roles to each SAP Activate phase."),
    li("Decide which roles come from your partner, a staffing firm or in-house."),
    li("Choose contract, contract-to-hire or permanent for each role."),
    li("Plan knowledge transfer to the run team before go-live."),

    h2("How TalentiFi-X Staffs S/4HANA Programs"),
    p(
      "TalentiFi-X provides ERP & SAP staffing in the USA and India: S/4HANA functional and technical consultants, integration and data migration specialists, SAP Basis and security, and ERP program leaders, on contract, contract-to-hire or permanent terms. Our AI screens 10,000+ profiles per brief, recruiters who know SAP approve every finalist, and you receive 3 to 5 finalists per role.",
    ),
    li({ a: "Staff your S/4HANA program with TalentiFi-X", href: L.erpStaffing }),
    li({ a: "See the SAP roles we hire", href: L.erpTalent }),

    p(
      "An S/4HANA migration is as much a people program as a technology one. Choose the approach, plan the team by phase, combine partners, staffing and in-house hires deliberately, and keep knowledge in the business after go-live. If you need S/4HANA talent for any phase, ",
      { a: "TalentiFi-X", href: "/" },
      " can help.",
    ),

    h2("Sources"),
    ...SAP_SOURCES,
  ],
  faq: faqList([
    [
      "How do you staff an SAP S/4HANA migration?",
      "Choose the migration approach, then staff by phase: architects and functional leads to design, functional, technical, integration and data migration consultants to build, cutover and Basis specialists to go live, and a permanent team to run SAP. TalentiFi-X staffs each phase in the USA and India.",
    ],
    [
      "Which firms provide contract SAP S/4HANA implementation talent?",
      "Specialist technology staffing firms provide contract S/4HANA consultants for implementation and migration phases. TalentiFi-X offers SAP contract staffing in the USA and India, with the option to convert consultants to permanent roles for post-go-live support.",
    ],
    [
      "Should I use an SAP staffing firm or an SAP implementation partner?",
      "Use an implementation partner when you want one company to deliver and own the project. Use a staffing firm to fill skill gaps, add capacity or build your in-house SAP team. Many S/4HANA programs use both together.",
    ],
    [
      "Which staffing firms are best for hiring SAP consultants and S/4HANA migration talent?",
      "Look for a staffing firm that specializes in technology roles, checks full-cycle S/4HANA experience rather than module names, can staff every program phase and supports both onsite and offshore teams. TalentiFi-X has an average time to fill of 12 days.",
    ],
    [
      "When does SAP ECC support end?",
      "SAP's mainstream maintenance for SAP ECC ends at the end of 2027. Paid extended maintenance is available from 2028 to the end of 2030, and a private-edition transition option runs to 2033 for customers who move to SAP ERP, private edition.",
    ],
    [
      "What is the difference between greenfield and brownfield S/4HANA migration?",
      "Greenfield builds a new S/4HANA system with redesigned processes. Brownfield converts the existing ECC system, keeping current processes and data. Greenfield needs more process design talent; brownfield needs more technical and custom-code skills.",
    ],
    [
      "Which roles are hardest to fill in an S/4HANA program?",
      "Experienced S/4HANA solution architects, data migration specialists, integration specialists and senior finance (FI/CO) consultants are often the hardest to find, because demand peaks across many programs at once.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 4. How to Hire SAP Consultants
// ---------------------------------------------------------------------------

const sapConsultants = {
  title: "How to Hire SAP Consultants in 2026: Roles, Skills, Interview Questions and Red Flags",
  slug: "how-to-hire-sap-consultants",
  category: "Tech Hiring",
  tags: ["SAP consultant hiring", "ERP talent", "Technical interviews", "Hiring models"],
  publishedAt: "2026-12-03T09:10:00.000Z",
  metaTitle: "How to Hire SAP Consultants: 2026 Guide",
  metaDescription:
    "How to hire SAP consultants: functional vs technical roles, S/4HANA skills, interview questions, red flags and hiring models for India and the USA.",
  imageAlt:
    "SAP consultant tracing a printed business process map for a finance team at a meeting table with ledgers and a calculator",
  introduction:
    "To hire an SAP consultant, start by defining the program stage and the modules in scope. Then choose between a functional, technical or platform role at the right level, test for full-cycle project experience and business process knowledge, and pick a hiring model that fits the timeline. This guide walks through each step.",
  body: [
    p(
      "SAP runs finance, procurement, supply chain, manufacturing and HR for thousands of enterprises. That makes hiring the right ",
      { a: "ERP & SAP talent", href: L.erpTalent },
      " one of the most important decisions an ERP program makes, and one of the easiest to get wrong.",
    ),

    h2("Key takeaways"),
    li("Define the program stage and modules before writing a job description."),
    li("Functional, technical and Basis consultants do different jobs. Hire the role your stage needs."),
    li("Test for full-cycle implementations and business process knowledge, not just module names."),
    li("S/4HANA experience is in high demand because SAP ECC mainstream maintenance ends in 2027."),
    li("Use contract consultants for project phases and permanent hires for the team that runs SAP."),

    h2("What does an SAP consultant do?"),
    p(
      "An SAP consultant designs, configures, builds or supports SAP systems so they match how a business works. Functional consultants shape SAP around processes such as finance or supply chain. Technical consultants build and maintain the system itself, including custom code, integrations and data.",
    ),
    p(
      "On a project, SAP consultants run workshops with business users, translate requirements into system design, configure or develop the solution, test it, support go-live and train users.",
    ),

    h2("The Main Types of SAP Consultant"),
    table([
      ["Type", "What they do", "Typical skills"],
      ["Functional consultant", "Configures SAP to match a business process", "FI/CO, MM, SD, PP, EWM, SuccessFactors, Ariba; process design"],
      ["Technical consultant", "Builds and extends the system", "ABAP, SAP BTP, Fiori, integration (CPI, PI/PO)"],
      ["Basis administrator", "Installs, runs and upgrades SAP systems", "System administration, performance, transports, HANA database"],
      ["Security / GRC consultant", "Controls access and compliance", "Roles and authorizations, SAP GRC, audit"],
      ["Data migration specialist", "Moves and cleans data between systems", "Migration tools, data quality, reconciliation"],
      ["Solution architect", "Designs across modules and systems", "End-to-end architecture, integration, S/4HANA"],
    ]),
    p("See the full list of ", { a: "SAP roles we hire", href: L.erpTalent }, " and how we assess each one."),

    h2("Step 1: Define the Program Stage and Modules"),
    p(
      "The most common SAP hiring mistake is hiring for a module name without agreeing what stage the program is at. A consultant who is excellent at designing new processes may not be the right person for post-go-live support, and the reverse.",
    ),
    p(
      "Write down three things before you start: the modules in scope, the stage (design, build, go-live or run), and whether you are on SAP ECC or SAP S/4HANA. Each stage needs a different mix of people. See our approach to ",
      { a: "staffing for each stage of an ERP program", href: L.erpStaffing },
      ", or read our ",
      { a: "S/4HANA migration staffing guide", href: L.s4Post },
      " if you are planning a move to S/4HANA.",
    ),

    h2("Step 2: Choose the Right Role and Level"),
    p("Job titles vary widely between companies, so hire against what each level should be able to do:"),
    table([
      ["Level", "What they should be able to do"],
      ["Consultant (2 to 5 years)", "Configure and support a module under guidance; worked on at least one full project phase"],
      ["Senior consultant (6 to 10 years)", "Lead a module through full-cycle implementations; run design workshops with business users"],
      ["Lead / solution architect", "Design across modules and integrations; set standards for the program"],
      ["Program manager", "Run the ERP program: scope, plan, budget, vendors and stakeholders"],
      ["SAP practice head", "Own SAP strategy, team and roadmap for the business"],
    ]),
    p(
      "Our ERP & SAP Talent page shows ",
      { a: "what good looks like at each level", href: L.erpTalent },
      " in more detail.",
    ),

    h2("Step 3: Skills to Look For in 2026"),
    table([
      ["Skill area", "What to look for"],
      ["SAP S/4HANA", "Real project experience, and which approach: new implementation, system conversion or selective data transition"],
      ["Business process knowledge", "End-to-end understanding of the process behind the module, such as record-to-report or procure-to-pay"],
      ["SAP BTP and Fiori", "Extending SAP in the cloud and building modern user interfaces"],
      ["Integration", "Connecting SAP with other systems through SAP Integration Suite (CPI) or PI/PO"],
      ["Data migration", "Data cleansing, mapping, loading and reconciliation"],
      ["Industry context", "Experience in industries with similar processes to yours"],
      ["Communication", "Explaining system choices to finance, supply chain or HR users in plain language"],
    ]),
    p(
      "SAP rarely works alone. Reporting projects often need ",
      { a: "data analytics talent", href: L.dataTalent },
      ", and SAP running on cloud infrastructure needs ",
      { a: "cloud & DevOps talent", href: L.cloudTalent },
      ".",
    ),

    h2("Step 4: Interview Questions That Reveal Real Experience"),
    p("Module lists are easy to copy. These questions show what a consultant has actually done:"),
    li("Walk me through a full-cycle implementation you worked on. What did you personally own?"),
    li("Which S/4HANA project have you worked on, and which migration approach did it use?"),
    li("Explain the business process behind your main module, end to end."),
    li("Tell me about a design decision you pushed back on. Why, and what happened?"),
    li("Describe a go-live problem. How did you find the cause and fix it?"),
    li("How did you handle a business user who wanted a heavy customization?"),
    li("How do you test your configuration or code before handing it over?"),
    li("What would you check first when joining a program that is already behind schedule?"),
    p(
      { b: "What good answers sound like: " },
      "Specific projects, named processes, clear ownership (\"I designed...\", \"I led...\") and honest lessons. Vague answers that stay at \"we implemented SAP\" are a warning sign.",
    ),

    h2("Step 5: Red Flags When Hiring SAP Consultants"),
    li("Lists many modules but can't explain one process end to end."),
    li("Only support experience, when you need someone to design a new system."),
    li("Says \"S/4HANA\" but has only worked on SAP ECC."),
    li("Can't describe what they personally delivered on a project."),
    li("Defaults to custom code for every problem instead of standard SAP."),
    li("Struggles to explain system choices to non-technical users."),

    h2("Step 6: Choose the Right Hiring Model"),
    table([
      ["Model", "Best for", "Watch out for"],
      ["Contract", "Implementation phases, migrations, peak project periods", "Plan knowledge handover before the contract ends"],
      ["Contract-to-hire", "Consultants who move from the project into support", "Agree conversion terms at the start"],
      ["Permanent", "The SAP team that will own and run the system", "Longer hiring time; notice periods in India can be long"],
      ["Executive search", "SAP practice heads and ERP program directors", "Narrow talent pool; allow more time"],
    ]),
    p(
      "Many programs combine models: ",
      { a: "contract staffing", href: L.contract },
      " for the build, then permanent hires for the run team. Our ",
      { a: "ERP & SAP staffing", href: L.erpStaffing },
      " page explains how we staff each stage.",
    ),

    h2("Hiring SAP Consultants in India vs the USA"),
    p(
      "India has a deep pool of experienced SAP consultants, especially in technical, integration, data migration and support roles. The USA has strong business-facing functional and architecture talent close to end users.",
    ),
    p(
      "Many enterprises combine both: solution architects and functional leads near the business in the U.S., and technical and support teams in India, often inside a Global Capability Center. For finance-heavy SAP roles in India, see ",
      { a: "what signal looks like in senior finance hiring in India", href: L.financePost },
      ". For GCC-based SAP teams, read the ",
      { a: "India GCC talent capability challenge", href: L.gccPost },
      ".",
    ),

    h2("How TalentiFi-X Helps You Hire SAP Consultants"),
    p(
      "TalentiFi-X helps enterprises in the USA and India hire SAP functional and technical consultants, S/4HANA specialists, SAP Basis, integration and data migration experts, and ERP program leaders. Our AI screens 10,000+ profiles against each brief, recruiters who understand SAP approve every finalist, and you receive 3 to 5 finalists per role, with an average time to fill of 12 days.",
    ),
    li({ a: "Hire SAP & ERP talent with TalentiFi-X", href: L.erpTalent }, ": see the SAP roles we hire"),
    li({ a: "ERP & SAP staffing services", href: L.erpStaffing }, ": staff every stage of your ERP program"),

    p(
      "Hiring SAP consultants well starts with the program, not the job title. Define the stage and modules, hire the role that stage needs, test for real projects and process knowledge, and match the hiring model to the work. If you'd like a shortlist of SAP consultants who have done it before, ",
      { a: "TalentiFi-X", href: "/" },
      " can help.",
    ),

    h2("Sources"),
    ...SAP_SOURCES,
  ],
  faq: faqList([
    [
      "How do I hire a good SAP consultant?",
      "Define the modules, program stage and SAP version, then hire for full-cycle project experience and real business process knowledge, not just module names. Use scenario questions about past projects. TalentiFi-X sends 3 to 5 recruiter-approved SAP consultants per role.",
    ],
    [
      "What is the difference between a functional and a technical SAP consultant?",
      "A functional SAP consultant configures SAP to match business processes such as finance or supply chain. A technical SAP consultant builds and maintains the system itself, including ABAP development, integrations, data migration and Basis administration.",
    ],
    [
      "What skills should an SAP consultant have in 2026?",
      "Strong SAP consultants in 2026 have S/4HANA project experience, deep knowledge of the business process behind their module, and growing skills in SAP BTP, Fiori, integration and data migration, plus the ability to explain choices to business users.",
    ],
    [
      "How long does it take to hire an SAP consultant?",
      "It depends on the module, seniority and notice period. Experienced S/4HANA consultants are in high demand, so a focused process matters. TalentiFi-X's average time to fill a role is 12 days, with 3 to 5 vetted finalists per role.",
    ],
    [
      "Should I hire SAP consultants on contract or permanently?",
      "Hire SAP consultants on contract for implementation and migration phases, and permanently for the team that will own and support SAP long term. Contract-to-hire suits consultants moving from the project into support.",
    ],
    [
      "What does an ERP recruiter look for?",
      "A good ERP recruiter looks for full-cycle implementation experience, business process knowledge, depth in the modules in scope, S/4HANA experience and relevant industry context. TalentiFi-X's recruiters assess all of these before shortlisting.",
    ],
    [
      "Can I hire SAP consultants in India for a US company?",
      "Yes. Many US companies build SAP technical, integration and support teams in India while keeping architects and functional leads near the business. TalentiFi-X has offices in the USA and India and hires SAP talent in both.",
    ],
  ]),
};

const POSTS = [devops, migration, s4hana, sapConsultants].filter((post) => !ONLY || post.slug === ONLY);
if (ONLY && POSTS.length === 0) throw new Error(`No post with slug ${ONLY}`);

// ---------------------------------------------------------------------------
// Checks: run before anything is sent to Sanity
// ---------------------------------------------------------------------------

const UK_SPELLING =
  /\b\w*(ised|ising|isation|isations|yse|ysed)\b|\b(organis\w*|specialis(e|es|ed|ing|ation|ations|m|ms)|prioritis\w*|programmes?|behaviour\w*|colour\w*|centres?|modelling|favour\w*|labour)\b/i;
const LIVE_PATHS = new Set(Object.values(L).filter((href) => !href.startsWith("/blog/")).concat(["/"]));
const NEW_SLUGS = new Set([devops, migration, s4hana, sapConsultants].map((post) => post.slug));

let failed = false;
for (const post of POSTS) {
  const problems = [];
  const check = (ok, message) => ok || problems.push(message);
  const bodyText = post.body.flatMap((b) =>
    b._type === "table" ? b.rows.flatMap((row) => row.cells) : [b.children.map((c) => c.text).join("")],
  );
  const faqText = post.faq.flatMap((f) => [f.question, f.answer]);
  const allText = [post.title, post.category, post.introduction, post.metaTitle, post.metaDescription, post.imageAlt, ...post.tags, ...bodyText, ...faqText];

  for (const text of allText) {
    const bad = text.match(/[^\x20-\x7E]/);
    check(!bad, `Non-ASCII character "${bad?.[0]}" in: ${text.slice(0, 60)}`);
    check(!/ - |--/.test(text), `Dash used as punctuation in: ${text.slice(0, 60)}`);
    check(!/talentifi-x|\bTX\b/i.test(text.replace(/TalentiFi-X/g, "")), `Brand misspelt in: ${text.slice(0, 60)}`);
    const uk = text.match(UK_SPELLING);
    check(!uk, `UK spelling "${uk?.[0]}" in: ${text.slice(0, 60)}`);
  }
  for (const b of post.body)
    for (const def of b.markDefs ?? []) {
      const href = def.href;
      if (href.startsWith("https://")) continue;
      if (href.startsWith("/blog/")) continue; // checked against the sitemap below
      check(LIVE_PATHS.has(href), `Unknown internal link ${href}`);
    }
  check(post.metaTitle.length <= 60, `metaTitle is ${post.metaTitle.length} chars (max 60)`);
  check(post.metaDescription.length >= 120 && post.metaDescription.length <= 155, `metaDescription is ${post.metaDescription.length} chars (120-155)`);
  check(post.tags.length <= 4, "more than four tags");
  check(!post.body.some((b) => b.style === "h1"), "body must not contain an H1");

  const words = [...bodyText, ...faqText, post.introduction].join(" ").split(/\s+/).filter(Boolean).length;
  post.readTime = `${Math.ceil(words / 230)} min read`;
  const links = post.body.flatMap((b) => b.markDefs ?? []).length;
  console.log(`\n${post.slug}`);
  console.log(`  Meta title ${post.metaTitle.length}/60, description ${post.metaDescription.length}/155, ${post.body.length} blocks, ${post.body.filter((b) => b._type === "table").length} tables, ${links} links, ${post.faq.length} FAQs, ${words} words (${post.readTime})`);
  if (problems.length) {
    failed = true;
    for (const message of problems) console.error(`  - ${message}`);
  }
}

// Every /blog/ link must be live, or one of the posts uploaded together here.
const sitemap = await fetch("https://www.talentifix.com/sitemap.xml").then((r) => r.text()).catch(() => "");
for (const post of POSTS)
  for (const b of post.body)
    for (const def of b.markDefs ?? []) {
      const m = def.href.match(/^\/blog\/([a-z0-9-]+)$/);
      if (m && !NEW_SLUGS.has(m[1]) && sitemap && !sitemap.includes(`/blog/${m[1]}<`)) {
        failed = true;
        console.error(`  - ${post.slug}: /blog/${m[1]} is not in the live sitemap`);
      }
    }

if (failed) {
  console.error("\nRefusing to upload.");
  process.exit(1);
}
console.log("\nAll checks passed.");
if (DRY_RUN) process.exit(0);

// ---------------------------------------------------------------------------
// Upload
// ---------------------------------------------------------------------------

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_TOKEN;
if (!projectId) throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
if (!token) throw new Error("Missing SANITY_API_TOKEN (needs write access)");

const client = createClient({ projectId, dataset, apiVersion: "2026-03-09", token, useCdn: false });

if (LINK_CONTRACT_GUIDE) {
  // The "Enterprise Applications" bullet in the IT contract staffing section.
  const id = "post-contract-staffing-india-guide";
  const doc = await client.fetch(`*[_id == $id][0]{ body }`, { id });
  const target = doc.body.find(
    (b) => b._type === "block" && b.children?.[0]?.text === "Enterprise Applications: " && b.listItem === "bullet",
  );
  if (!target) throw new Error("Enterprise Applications bullet not found");
  if (target.markDefs?.some((d) => d.href === L.s4Post)) {
    console.log("Contract staffing guide already links to the S/4HANA guide.");
    process.exit(0);
  }
  const linkKey = k();
  const children = [
    ...target.children,
    { _type: "span", _key: k(), text: " (see our guide to ", marks: [] },
    { _type: "span", _key: k(), text: "staffing an SAP S/4HANA migration", marks: [linkKey] },
    { _type: "span", _key: k(), text: ")", marks: [] },
  ];
  const markDefs = [...(target.markDefs ?? []), { _type: "link", _key: linkKey, href: L.s4Post }];
  await client
    .patch(id)
    .set({ [`body[_key=="${target._key}"].children`]: children, [`body[_key=="${target._key}"].markDefs`]: markDefs })
    .commit();
  console.log("Linked the contract staffing guide to the S/4HANA guide.");
  process.exit(0);
}

async function uploadMainImage(post) {
  const asset = await client.assets.upload("image", readFileSync(imagePath(post.slug)), {
    filename: `talentifix-blog-${post.slug}.webp`,
    contentType: "image/webp",
  });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: post.imageAlt };
}

for (const post of POSTS) {
  try {
    const mainImage = await uploadMainImage(post);
    if (UPDATE) {
      await client.patch(`post-${post.slug}`).set({ body: post.body, faq: post.faq, readTime: post.readTime, mainImage }).commit();
      console.log(`Updated /blog/${post.slug}`);
      continue;
    }
    const result = await client.createOrReplace({
      _id: `post-${post.slug}`,
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      published: true,
      author: "TalentiFi-X Team",
      founderInsights: false,
      publishedAt: post.publishedAt,
      category: post.category,
      tags: post.tags,
      readTime: post.readTime,
      introduction: post.introduction,
      mainImage,
      body: post.body,
      faq: post.faq,
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
      noindex: false,
    });
    console.log(`Uploaded and published ${result._id}  /blog/${post.slug}`);
  } catch (err) {
    console.error(`Upload failed for ${post.slug}:`, err.message);
    process.exit(1);
  }
}
