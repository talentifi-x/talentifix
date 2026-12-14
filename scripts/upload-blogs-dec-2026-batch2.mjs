/**
 * Publish the six December 2026 hiring guides from the two client Word briefs.
 * The first answer paragraph is the introduction. The published FAQ schema
 * takes plain text, so the FAQ destinations are linked in the article body.
 *
 * Usage:
 *   node --env-file=.env.local scripts/upload-blogs-dec-2026-batch2.mjs --dry-run
 *   node --env-file=.env.local scripts/upload-blogs-dec-2026-batch2.mjs
 *   node --env-file=.env.local scripts/upload-blogs-dec-2026-batch2.mjs --update [--only <slug>]
 *
 * --update patches body, FAQ, read time and main image, preserving other
 * Studio fields. --dry-run can be combined with --update or --only.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
// next-sanity re-exports the client under pnpm.
import { createClient } from "next-sanity";

const DRY_RUN = process.argv.includes("--dry-run");
const UPDATE = process.argv.includes("--update");
const onlyIndex = process.argv.indexOf("--only");
const ONLY = onlyIndex > -1 ? process.argv[onlyIndex + 1] : null;
if (onlyIndex > -1 && (!ONLY || ONLY.startsWith("--"))) throw new Error("--only requires a slug");

const AUTHOR = "TalentiFi-X Team";
const SITE = "https://www.talentifix.com";
const imageFilename = (slug) => "talentifix-blog-" + slug + ".webp";
const imagePath = (slug) =>
  fileURLToPath(new URL("../Blogs/images/" + imageFilename(slug), import.meta.url));

// ---------------------------------------------------------------------------
// Portable Text helpers
// ---------------------------------------------------------------------------

let keyCounter = 0;
const k = () => "k" + (++keyCounter).toString(36) + Math.random().toString(36).slice(2, 8);

/** A string is plain text, { b } is bold, and { a, href } is a link. */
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
const h3 = (text) => block("h3", [text]);
const li = (...parts) => block("normal", parts, "bullet");
const numbered = (...parts) => block("normal", parts, "number");
/** The first row is the header. */
const table = (rows) => ({
  _type: "table",
  _key: k(),
  rows: rows.map((cells) => ({ _type: "tableRow", _key: k(), cells })),
});
const faqList = (pairs) => pairs.map(([question, answer]) => ({ _key: k(), _type: "faqItem", question, answer }));

const L = {
  cloudTalent: "/talent/cloud-devops-talent",
  cloudMigrationTalent: "/talent/cloud-migration-engineers-aws-azure",
  cloudStaffing: "/services/cloud-devops-staffing",
  devSecOpsTalent: "/talent/devsecops-engineers-cloud-security",
  cyberTalent: "/talent/cybersecurity-talent",
  dataTalent: "/talent/data-engineering-cloud-analytics",
  softwareTalent: "/talent/software-engineering-talent",
  fullStackTalent: "/talent/full-stack-developers-saas-products",
  genAiTalent: "/talent/generative-ai-llm-talent-usa",
  aiMlTalent: "/talent/ai-machine-learning-talent",
  mlOpsTalent: "/talent/mlops-engineers-production-ml",
  sapTalent: "/talent/sap-s4hana-data-migration-specialists",
  sapStaffing: "/services/erp-sap-staffing",
  startHiring: "/start-hiring",
  cloudTeamGuide: "/blog/how-to-build-a-cloud-migration-team",
  sapStaffingGuide: "/blog/sap-s4hana-migration-staffing-guide",
  devOpsGuide: "/blog/how-to-hire-devops-and-cloud-engineers",
  cloudMigrationPost: "/blog/cloud-migration-engineer-hiring",
  fullStackPost: "/blog/hire-full-stack-saas-developers",
  sapMigrationPost: "/blog/sap-data-migration-hiring-checklist",
  genAiPost: "/blog/hire-generative-ai-llm-engineers",
  dataPost: "/blog/hire-data-engineers-cloud-analytics",
  devSecOpsPost: "/blog/how-to-hire-devsecops-engineers",
  azureLandingZone: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/ready-azure-landing-zone",
  sapMigrationCockpit: "https://help.sap.com/docs/sap_s4hana_on-premise/29193bf0ebdd4583930b2176cb993268/c67e14ff693e423aae2b96d9f3b0fc91.html",
  cisaSbom: "https://www.cisa.gov/sites/default/files/2024-10/SBOM%20Framing%20Software%20Component%20Transparency%202024.pdf",
};

// ---------------------------------------------------------------------------
// 1. Cloud Migration Engineer Hiring: 7 Skills to Verify
// ---------------------------------------------------------------------------

const cloudMigration = {
  title: "Cloud Migration Engineer Hiring: 7 Skills to Verify Before Moving AWS or Azure Workloads",
  slug: "cloud-migration-engineer-hiring",
  category: "Tech Hiring",
  tags: ["Cloud migration", "AWS and Azure", "Technical interviews", "Cutover planning"],
  publishedAt: "2026-12-14T09:00:00.000Z",
  metaTitle: "Cloud Migration Engineer Hiring: 7 Skills to Verify",
  metaDescription: "Hiring AWS or Azure cloud migration engineers? Learn seven practical skills to verify, interview scenarios and how to staff migration waves.",
  imageAlt: "Engineer tracing a migration path from server blocks to a cloud outline on a desk diagram",
  introduction: "Building an application in AWS or Azure is not the same as moving a business-critical application into it. An engineer may know cloud services well yet have never managed legacy dependencies, replication windows or a rollback when a live cutover fails.",
  body: [
    h2("Why cloud migration experience is not the same as cloud experience"),
    p(
      "That distinction matters when hiring. Your requirement should state the source environment, target platform, applications in scope, migration waves, allowable downtime and who owns go-live. For broader sequencing and staffing, see the existing ",
      { a: "cloud migration team guide", href: L.cloudTeamGuide },
      ".",
    ),
    h2("Seven capabilities to assess"),
    numbered("Discovery and dependencies. Ask candidates how they map application dependencies, network routes, databases and upstream services before setting a wave plan. Strong answers explain how they validate the dependency map with application owners."),
    numbered(
      "Landing zone design. Look for experience with identity, accounts or subscriptions, policies, logging, encryption and networking before workloads move. \"I configured a VM\" is not proof of ",
      { a: "landing zone ownership", href: L.azureLandingZone },
      ".",
    ),
    numbered("Infrastructure as code. Engineers should be able to describe repeatable deployments using tools such as Terraform, CloudFormation or Bicep, including change review and drift management."),
    numbered(
      "Data movement and validation. Ask how they choose migration mechanisms, minimize disruption and reconcile source versus target data. For especially complex pipelines, ",
      { a: "data engineering specialists", href: L.dataTalent },
      " may need to work alongside the migration team. See the ",
      { a: "data engineering hiring guide", href: L.dataPost },
      " for the skills to assess.",
    ),
    numbered("Cutover and rollback. A senior candidate should explain a real go/no-go decision, test checklist, outage communication, fallback trigger and post-cutover checks."),
    numbered(
      "Security controls. Assess access management, secrets, audit logs and hybrid connectivity. Teams with significant compliance requirements may also need dedicated cloud security or ",
      { a: "DevSecOps expertise", href: L.devSecOpsTalent },
      ". Use the ",
      { a: "DevSecOps hiring scorecard", href: L.devSecOpsPost },
      " to assess that role.",
    ),
    numbered(
      "Reliability after migration. Successful moves end with monitored services, operational runbooks, incident ownership and cost visibility, not simply a \"migration complete\" ticket. For deeper guidance on coordinating workloads, see the ",
      { a: "cloud migration team planning guide", href: L.cloudTeamGuide },
      ".",
    ),
    h2("Three interview questions that reveal real project experience"),
    p("\"Which production workload did you migrate, why was that strategy selected, and what changed after testing?\" Ask for an actual constraint rather than a textbook framework."),
    p("\"Describe a cutover that did not go to plan.\" Listen for incident triage, decisions made under pressure and what the team changed afterward."),
    p("\"How would you prevent configuration drift across migration waves?\" A credible answer should connect infrastructure as code, reviews, testing and ownership."),
    h2("Match staffing to the project phase"),
    p(
      "A migration architect and landing zone engineers are needed early. Migration engineers, database specialists and testers become important as waves begin. Reliability engineers should join before production cutover. ",
      { a: "Contract talent", href: L.cloudStaffing },
      " can cover the temporary peak, while permanent hires can own the platform after the move.",
    ),
    p(
      "Explore ",
      { a: "cloud migration engineer staffing", href: L.cloudMigrationTalent },
      " for role coverage in India and the USA. When your workload list and schedule are defined, ",
      { a: "discuss your hiring requirement with TalentiFi-X", href: L.startHiring },
      ".",
    ),
    h2("A cloud migration hiring scorecard employers can use"),
    p("Evaluate candidates against six dimensions: dependency discovery; target-state security and networking; infrastructure as code; migration and data validation; cutover and rollback; and post-migration operations. For each dimension, require one example, one artifact or decision, and one measurable acceptance criterion. A resume that mentions AWS or Azure alone does not establish readiness to move an enterprise workload."),
    h2("Example: test the candidate with a high-risk cutover"),
    p("Scenario: a revenue-critical application must move from on-premises infrastructure to Azure over a short maintenance window, with a database dependency and a firm rollback deadline. Ask the candidate to identify unknown dependencies, plan a dry run, define a go/no-go owner, verify data integrity, specify rollback triggers and establish post-cutover monitoring. A strong answer explains what to do when replication lag remains above tolerance at the decision point."),
    h2("Red flags and evidence to request"),
    p("Be cautious of candidates who promise zero downtime without discovery, treat a backup as a complete rollback plan, or cannot say who signs off a migration wave. Request sanitized runbooks, test matrices, architecture diagrams or incident retrospectives when permitted. Score reasoning and ownership, not access to confidential customer documents."),
  ],
  faq: faqList([
    [
      "How do you evaluate AWS or Azure migration engineer experience?",
      "Ask for a real production migration and have the engineer walk through discovery, dependency mapping, target landing zone, identity and networking, rehearsal, cutover and rollback. Request an anonymized architecture diagram or change plan where confidentiality allows. Strong candidates explain decisions, failure modes, ownership and measurable acceptance criteria. A list of AWS or Azure certifications alone does not show this. For a role-specific checklist, review cloud migration engineer hiring requirements.",
    ],
    [
      "What is the difference between a cloud engineer and a cloud migration engineer?",
      "A cloud engineer typically builds, automates and operates cloud infrastructure. A cloud migration engineer specializes in moving existing applications, infrastructure and data to the cloud while managing dependencies, data integrity, downtime and rollback. The roles overlap, but migration hiring should test cutover and transition experience directly. For related responsibilities, compare the cloud migration team guide.",
    ],
    [
      "Should I hire cloud migration engineers on contract or permanently?",
      "Choose contract staffing for a defined discovery, migration-wave or cutover project with clear handover milestones. Choose permanent hiring when the engineer will own the cloud platform, security and reliability after migration. Contract-to-hire may suit uncertain long-term workloads, but the role scope and responsibilities should determine the model. To discuss project-based or long-term hiring, explore TalentiFi-X cloud migration staffing.",
    ],
    [
      "Which skills are essential for an Azure migration engineer?",
      "Prioritize experience with Azure landing zones, hybrid networking, Microsoft Entra ID, infrastructure as code, monitoring, migration assessment and workload validation. Depending on the estate, Azure Migrate, database migration tooling and identity coexistence may matter. Verify relevant implementation outcomes rather than requiring every Azure service on a checklist. See the practical capabilities covered by AWS and Azure migration engineer recruitment.",
    ],
    [
      "How do I prepare a cloud migration engineer job description?",
      "Describe your source environment, target cloud, application and database portfolio, migration waves, required security controls, downtime limits and cutover ownership. Add success measures such as validated workloads, completed rollback tests and operational handover. Separate essential migration experience from optional certifications. When the job scope is defined, you can share your migration hiring requirement with the recruitment team.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 2. Hiring Full Stack Developers for SaaS
// ---------------------------------------------------------------------------

const fullStack = {
  title: "Hiring Full Stack Developers for SaaS: What an End-to-End Engineer Must Actually Know",
  slug: "hire-full-stack-saas-developers",
  category: "Tech Hiring",
  tags: ["Full stack developers", "SaaS engineering", "Technical interviews", "Application architecture"],
  publishedAt: "2026-12-07T09:00:00.000Z",
  metaTitle: "Hiring Full Stack Developers for SaaS",
  metaDescription: "Hiring full stack developers for SaaS? Evaluate product ownership, multi-tenancy, APIs, billing and production skills with a practical scorecard.",
  imageAlt: "Two engineers reviewing a SaaS workspace wireframe beside a laptop in a city office",
  introduction: "A resume that lists React, Node.js and SQL does not tell you whether a developer can own a customer-facing SaaS feature. Product teams need people who can move from a user story to a secure interface, reliable API, data model, deployment and ongoing support.",
  body: [
    h2("The difference between a full stack resume and SaaS ownership"),
    p("A developer who has built websites may be a strong engineer, but SaaS products introduce recurring demands such as customer isolation, identity integration, usage limits and continuously running production systems. Define those responsibilities before screening candidates."),
    h2("Five skills that separate strong SaaS developers"),
    numbered("Multi-tenant architecture. Ask how tenant data is isolated, how authorization is enforced and what happens when one tenant creates unusual load. The answer should address security as well as database design."),
    numbered("Authentication and permissions. Assess experience with session handling, role-based access, SSO and the boundaries between frontend checks and server-side enforcement."),
    numbered("APIs and integration reliability. A good candidate can discuss versioning, idempotency, retries, webhooks, rate limiting and failure monitoring, not just endpoint creation."),
    numbered(
      "Subscription and billing logic. SaaS features frequently need plan entitlements, trials, usage tracking, payment events and careful handling of failed or duplicate webhook deliveries. If your product includes AI features, clarify which work needs ",
      { a: "generative AI and LLM specialists", href: L.genAiTalent },
      " rather than a generalist.",
    ),
    numbered("Shipping and operating features. Look for tests, feature flags, observability, incident fixes and release ownership. The ability to explain a production failure is often more useful than a polished demo."),
    h2("Use a practical interview instead of a trivia quiz"),
    p("Give the candidate a realistic brief: \"A B2B SaaS customer needs to invite teammates with different access levels, under a paid subscription.\" Ask them to sketch the user flow, API, schema, authorization checks, tests and rollout."),
    p("The goal is not a perfect architecture on the first attempt. Score how the candidate handles requirements, trade-offs, data isolation and operational risks. Also ask what they would deliberately leave out of version one."),
    h2("Choose the right team and hiring model"),
    p(
      "A startup may need a senior product-minded generalist; a mature product may need specialists in frontend, backend, platform and QA. If a feature uses AI capabilities, the ",
      { a: "generative AI and LLM engineering", href: L.genAiTalent },
      " team may be a complementary skill set rather than a substitute for full stack engineers. See the ",
      { a: "generative AI hiring guide", href: L.genAiPost },
      " for the skills to assess.",
    ),
    p(
      "Review the ",
      { a: "full stack developer talent page", href: L.fullStackTalent },
      " and broader ",
      { a: "software engineering recruitment services", href: L.softwareTalent },
      ". To hire for your product roadmap in India or the USA, ",
      { a: "share your requirement", href: L.startHiring },
      ", including stack, feature ownership, seniority and working arrangement.",
    ),
    h2("A practical scorecard for SaaS full stack recruitment"),
    p("Evaluate frontend accessibility and state management; backend APIs and authorization; relational data modeling; multi-tenant isolation; automated testing and deployment; and operational support. Require examples of trade-offs such as keeping authorization server-side, handling webhooks idempotently, and rolling out a schema change without disrupting active customers."),
    h2("Example: design a paid workspace feature"),
    p("Give a candidate this scenario: a SaaS customer invites colleagues, assigns admin and viewer roles, upgrades a plan, and receives billing webhook retries. Ask for data tables, key API endpoints, permission checks, test cases and observability. A strong candidate addresses tenant isolation, duplicate events and a safe rollout rather than only implementing screens."),
    h2("Evidence and hiring red flags"),
    p("Ask for a walkthrough of a feature the candidate shipped, one incident they debugged and one decision they would change. Be cautious if authorization is only in the frontend, a developer ignores failure states, or a candidate cannot explain how customer data stays separated. Evaluate collaboration with design, product and QA as well as code quality."),
  ],
  faq: faqList([
    [
      "What should I look for when hiring a full stack developer for SaaS?",
      "Prioritize evidence of complete features shipped to production, including interface, APIs, database, permissions, tests, deployment and ongoing support. Assess SaaS concerns such as multi-tenancy and billing. For relevant role coverage, explore full stack developer recruitment for SaaS.",
    ],
    [
      "Which full stack stack is best for a SaaS application?",
      "There is no universal best stack. Common options include React and Node.js, Python with FastAPI or Django, Java with Spring Boot, and .NET. Choose based on existing architecture, team expertise and product needs. Align the required stack with the full stack SaaS developer role before interviewing.",
    ],
    [
      "How do you test full stack developers during recruitment?",
      "Give a realistic feature brief and ask the candidate to design the UI, APIs, data model, authorization, tests and rollout plan. Discuss trade-offs and production failures rather than relying only on trivia questions. Use the software engineering hiring expertise page to map adjacent specialist roles.",
    ],
    [
      "Can companies in the USA hire full stack developers in India?",
      "Yes. Distributed SaaS teams can work across the USA and India when feature ownership, product access, collaboration hours, security requirements and handovers are well defined. For recruitment discussions involving India and the US, review full stack developers for SaaS products.",
    ],
    [
      "Is a full stack developer the same as a software engineer?",
      "Full stack describes coverage across frontend and backend product layers. Software engineer is broader and may include specialists in backend, mobile, platform, testing or other domains. Compare adjacent skill coverage through software engineering talent recruitment.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 3. SAP S/4HANA Data Migration Hiring Checklist
// ---------------------------------------------------------------------------

const sapMigration = {
  title: "SAP S/4HANA Data Migration: The Hiring Checklist That Protects Your Go-Live",
  slug: "sap-data-migration-hiring-checklist",
  category: "Modern Staffing",
  tags: ["SAP S/4HANA", "Data migration", "ERP staffing", "Data reconciliation"],
  publishedAt: "2026-12-08T09:00:00.000Z",
  metaTitle: "SAP S/4HANA Data Migration Hiring Checklist",
  metaDescription: "Staffing an SAP S/4HANA migration? Learn the roles, mock-load checks and interview questions that help protect data quality and go-live.",
  imageAlt: "Colleagues comparing two sets of data grids and checking highlighted cells at a conference table",
  introduction: "SAP S/4HANA programs can appear technically ready while their data is not. A migration is only complete when the business can use accurate customer, supplier, material, open-item and financial records in the target system.",
  body: [
    h2("A successful cutover depends on trustworthy business data"),
    p(
      "That makes ",
      { a: "SAP data migration recruitment", href: L.sapStaffing },
      " different from hiring a general ETL developer. Teams need specialists who understand source data, SAP business objects, mapping rules, repeated mock loads and business sign-off.",
    ),
    h2("Four roles to staff before the critical migration window"),
    li(
      { b: "Data migration lead: " },
      "owns the object inventory, migration strategy, dependencies, trial-load plan, cutover readiness and escalation.",
    ),
    li(
      { b: "Functional data consultant: " },
      "connects source fields and business processes to S/4HANA requirements, including business-partner changes and finance controls.",
    ),
    li(
      { b: "Migration developer: " },
      "builds extraction, transformation, loading and repeatable validation using the appropriate SAP tooling and SQL.",
    ),
    li(
      { b: "Reconciliation and data quality specialist: " },
      "profiles duplicates and gaps, verifies counts and balances, documents exceptions and obtains business approval.",
    ),
    p(
      "Workload changes across ",
      { a: "greenfield, brownfield and selective transitions", href: L.sapStaffingGuide },
      ". A candidate with one approach is not automatically qualified for another.",
    ),
    h2("What to verify during interviews"),
    p("Ask: \"Which data objects did you own in your most recent S/4HANA program?\" Seek a specific answer about customers, business partners, materials, finance documents or open orders."),
    p("Ask: \"Tell us about a mock load that failed.\" A strong candidate should describe root cause, cleansing or mapping corrections, rerun and evidence of successful reconciliation."),
    p(
      "Ask: \"How did you obtain business sign-off?\" Technical load completion is different from business acceptance; a convincing answer explains controls, ownership and unresolved exceptions. For connected cloud-platform changes, coordinate with ",
      { a: "cloud migration engineering talent", href: L.cloudMigrationTalent },
      " during transition planning. See the ",
      { a: "cloud migration engineer hiring guide", href: L.cloudMigrationPost },
      " for help evaluating that role.",
    ),
    p(
      "Check tools in context, not as a vocabulary test. ",
      { a: "SAP S/4HANA Migration Cockpit", href: L.sapMigrationCockpit },
      ", SAP Data Services, SAP MDG and SQL may all matter, depending on the migration approach.",
    ),
    h2("A practical readiness checklist"),
    p("Before a critical cutover, confirm there is a data owner for every object; documented transformation rules; a defect and exception process; repeatable mock loads; reconciled balances and counts; agreed sign-off criteria; and named support owners after go-live."),
    p("Avoid assuming the program can solve data issues during cutover weekend. Early ownership of data quality reduces the risk of late surprises."),
    h2("Build the SAP team around the actual migration scope"),
    p(
      "Review ",
      { a: "SAP data migration specialists", href: L.sapTalent },
      " for S/4HANA-specific roles. Broader integration or application dependencies may require ",
      { a: "cloud migration engineers", href: L.cloudMigrationTalent },
      " and ",
      { a: "data engineering talent", href: L.dataTalent },
      " as well.",
    ),
    p(
      "TalentiFi-X supports SAP and specialist technology staffing in India and the USA. ",
      { a: "Discuss your SAP hiring plan", href: L.startHiring },
      " with the migration approach, objects, timeline and required experience.",
    ),
    h2("The SAP migration hiring scorecard"),
    p("Test data profiling and cleansing, source-to-target mapping, migration tooling, mock-load planning, reconciliation and business sign-off. A strong specialist connects field-level rules to business consequences, such as an incorrect payment term or business partner reference, and can demonstrate control over exceptions and re-runs."),
    h2("Example: a mock-load failure before cutover"),
    p("Scenario: the first mock load reports a high technical success rate but finance rejects the resulting balances and duplicate customer records remain. Ask candidates to identify reconciliation levels, error ownership, remediation order and the criteria for another rehearsal. A valuable answer separates successful loading from validated business data."),
    h2("Proof of readiness, not tool-name matching"),
    p("Ask about documented mapping rules, sample reconciliations, mock-load reports and cutover defect logs where disclosure is allowed. Do not assume that experience with SAP Migration Cockpit automatically demonstrates business-domain knowledge. Require collaboration examples with finance, procurement and process owners before go-live."),
  ],
  faq: faqList([
    [
      "What does an SAP S/4HANA data migration specialist do?",
      "An SAP S/4HANA data migration specialist maps legacy data to the target model, plans extraction and transformation, validates business rules, supports mock loads and reconciles the migrated records. They coordinate closely with functional owners, finance, operations and testing teams to make data usable at go-live. Review the skills expected of SAP S/4HANA data migration specialists.",
    ],
    [
      "Which SAP data migration tools should I ask candidates about?",
      "Depending on the migration approach, ask about SAP S/4HANA Migration Cockpit, SAP Data Services, SAP MDG, SQL and the controls used for mock loads, exceptions and reconciliation. For role-specific staffing, see SAP data migration recruitment.",
    ],
    [
      "What is the difference between greenfield and brownfield SAP migration?",
      "Greenfield usually starts with a new S/4HANA implementation and selected data loads. Brownfield converts an existing SAP system. Each approach changes the data preparation and specialist experience needed. Before selecting candidates, align the project approach with SAP S/4HANA migration talent requirements.",
    ],
    [
      "How many mock data migrations should an SAP project run?",
      "There is no universal number. The program should run enough representative trial loads to validate mappings, defect resolution, timings, cutover steps and business reconciliation before go-live. The SAP data migration specialist hiring page can help frame the responsibilities you need.",
    ],
    [
      "How do you assess an SAP data migration consultant?",
      "Request examples of owned data objects, failed mock loads, data quality fixes, reconciliation methods and business sign-off. Look for practical knowledge of the chosen SAP transition approach. For a practical next step, explore SAP migration specialist recruitment.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 4. How to Hire Generative AI and LLM Engineers
// ---------------------------------------------------------------------------

const generativeAi = {
  title: "How to Hire Generative AI and LLM Engineers Who Can Deliver Production Systems",
  slug: "hire-generative-ai-llm-engineers",
  category: "Tech Hiring",
  tags: ["Generative AI", "LLM engineers", "RAG", "LLMOps"],
  publishedAt: "2026-12-09T09:00:00.000Z",
  metaTitle: "How to Hire Generative AI and LLM Engineers",
  metaDescription: "Hiring generative AI and LLM engineers? Assess RAG quality, evaluations, security, model operations and production delivery before you shortlist.",
  imageAlt: "Engineer arranging cards for a retrieval workflow beside a laptop displaying evaluation charts",
  introduction: "Many developers can connect an LLM API to a chat interface. Far fewer have been accountable for retrieval accuracy, latency, data permissions, cost, monitoring and failure handling once real users rely on the system.",
  body: [
    h2("A chatbot demo is not proof of production readiness"),
    p("Hiring for generative AI requires specifying the work to be delivered. Are you building an internal knowledge assistant, customer-support workflow, coding tool or agent that can act on enterprise systems? Each needs a different balance of model, data, software and security skills."),
    h2("Five competencies worth testing"),
    li(
      { b: "Retrieval-augmented generation (RAG): " },
      "Candidates should explain document ingestion, chunking, access control, hybrid search, reranking and how to evaluate retrieval quality rather than simply naming a vector database.",
    ),
    li(
      { b: "Evaluation and reliability: " },
      "Ask how they build test sets, measure groundedness and task success, track regressions and choose human review thresholds. Model outputs vary, so test strategy matters.",
    ),
    li(
      { b: "Safety and access management: " },
      "Look for practical controls around prompt injection, tool permissions, sensitive data, logging and isolation between customers.",
    ),
    li(
      { b: "LLMOps and cost: " },
      "Good engineers can discuss tracing, rate limits, caching, model routing, latency budgets, token expenditure and rollout or rollback plans. If your team also runs predictive models, see ",
      { a: "MLOps engineers for production ML", href: L.mlOpsTalent },
      ".",
    ),
    li(
      { b: "Agentic workflows: " },
      "Where agents call tools or alter systems, assess approval gates, idempotency, permission boundaries, retries and auditability. These should be explicit design choices, not afterthoughts. If reliable data ingestion is a delivery dependency, involve ",
      { a: "cloud data engineering specialists", href: L.dataTalent },
      " early.",
    ),
    h2("A useful interview exercise"),
    p("Present a real scenario: \"Build a support assistant that answers from internal policy documents, respects employee permissions and escalates uncertain answers.\" Ask the candidate for architecture, example evaluation cases, retrieval failure modes and the first production metrics they would monitor."),
    p("Ask what they would do if the model provides a fluent answer sourced from the wrong document or a user attempts to access content outside their permissions. The response should demonstrate testing and guardrails, not confidence in prompting alone."),
    h2("Hire for the stage, not the trend"),
    p(
      "A prototype may need an applied AI engineer. Production retrieval often needs an RAG engineer plus data engineering support. A high-volume customer product may also need LLMOps, security and a ",
      { a: "full stack SaaS developer", href: L.fullStackTalent },
      ". Read the wider ",
      { a: "AI and machine learning staffing services", href: L.aiMlTalent },
      " when your requirements extend beyond LLM applications. The ",
      { a: "full stack SaaS hiring guide", href: L.fullStackPost },
      " covers that role in more detail.",
    ),
    p(
      "For US employers evaluating contract, contract-to-hire or permanent options, explore ",
      { a: "generative AI and LLM engineer staffing", href: L.genAiTalent },
      ". ",
      { a: "Share your AI project requirements", href: L.startHiring },
      " to start a role-specific hiring conversation.",
    ),
    h2("Production LLM hiring scorecard"),
    p("Test application engineering, retrieval quality where needed, groundedness evaluation, permission boundaries, prompt-injection resistance, model observability, cost/latency trade-offs and deployment governance. Assess whether candidates know when an LLM should answer, cite a source, ask for clarification or defer to a human."),
    h2("Example: evaluate an internal policy assistant"),
    p("Scenario: the assistant searches thousands of documents with different employee permissions; policies change often and some sources conflict. Ask how the engineer would create a gold-standard evaluation set, measure retrieval misses, enforce access at retrieval time, handle stale documents and review failures. A strong candidate proposes traceability and continuous evaluation, not merely a better prompt."),
    h2("What employers should verify before an offer"),
    p("Request an architecture explanation, evaluation protocol and one debugging story. Probe how the candidate prevented private data leakage, managed prompt injection through retrieved content and monitored costs after deployment. Be cautious of impressive demo videos without evidence of security, reproducibility or operations."),
  ],
  faq: faqList([
    [
      "What skills should a generative AI engineer have?",
      "Production generative AI engineers typically need software engineering, model API integration, evaluation, observability, security, performance and cost management. For retrieval-augmented generation, add document ingestion, search and ranking, grounded-answer testing and access control. The right mix depends on the product rather than on a single job-title definition. Compare these responsibilities with generative AI and LLM engineering talent.",
    ],
    [
      "What is the difference between an LLM engineer and an ML engineer?",
      "An LLM engineer often focuses on applications using large language models, retrieval systems, prompt/tool orchestration and production evaluations. An ML engineer may build and operate a broader range of predictive models and ML infrastructure. Some roles overlap; define the delivery objective before choosing the title. For broader predictive-model and MLOps skills, see AI and machine learning hiring.",
    ],
    [
      "How do you interview an RAG engineer?",
      "Ask candidates to design an internal-document assistant with permissions, outdated documents and conflicting answers. Evaluate their ingestion strategy, retrieval and reranking choices, evaluation dataset, groundedness checks, access boundaries and incident response. Require a clear plan for when the system should abstain or escalate to a person. You can align an RAG-focused hiring brief with generative AI and LLM engineer recruitment.",
    ],
    [
      "Do I need an LLM engineer or a prompt engineer?",
      "If the project is primarily testing conversation flows, prompt design expertise may help. If it requires production integrations, secure retrieval, monitoring, tool calls or cost controls, hire an engineer with software and LLM systems experience. Most enterprise applications need a broader implementation role than prompting alone. For production application requirements, review LLM engineering staffing.",
    ],
    [
      "Can I hire generative AI engineers on contract in the USA?",
      "Yes. Contract staffing can cover a scoped proof of concept, RAG implementation or evaluation project. Permanent hiring is often better for sustained product ownership and security governance, while contract-to-hire may help assess a longer-term fit. Specify data-access requirements and deliverables before engaging candidates. To discuss the appropriate engagement model, submit a generative AI hiring brief.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 5. Hiring Data Engineers for Cloud Analytics
// ---------------------------------------------------------------------------

const dataEngineering = {
  title: "Hiring Data Engineers for Cloud Analytics: Skills Beyond SQL and ETL",
  slug: "hire-data-engineers-cloud-analytics",
  category: "Tech Hiring",
  tags: ["Data engineering", "Cloud analytics", "Data quality", "Technical interviews"],
  publishedAt: "2026-12-10T09:00:00.000Z",
  metaTitle: "Hiring Data Engineers for Cloud Analytics",
  metaDescription: "Looking to hire cloud data engineers? Assess pipeline reliability, modeling, orchestration, observability and Snowflake or Databricks experience.",
  imageAlt: "Engineer pointing at a data pipeline diagram and an analytics chart on an office desk",
  introduction: "A data engineer can move data from one system to another and still leave an analytics team with unreliable figures, unclear ownership and costly refresh failures. Modern data engineering hiring should emphasize trustworthy datasets that business teams can actually use.",
  body: [
    h2("A working pipeline is not necessarily a reliable data platform"),
    p("Before posting a role, write down the business outcome: reliable financial dashboards, near-real-time operational data, governed AI datasets or migration from legacy warehousing. That determines which capabilities to prioritize."),
    h2("Six capabilities to include in your hiring scorecard"),
    numbered("SQL and data modeling. Ask candidates how they design fact and dimension tables, handle slowly changing dimensions, maintain definitions and improve query performance."),
    numbered("Pipeline design. Assess ingestion, batch versus streaming decisions, incremental updates, schema changes and idempotency. Candidates should explain recovery after partially failed loads."),
    numbered("Cloud platform experience. Snowflake, Databricks, Spark and major cloud services can be relevant, but platform familiarity should be linked to workloads and architecture rather than tool-name counts."),
    numbered("Transformation and orchestration. Look for tests, version-controlled transformations, scheduling, alerting and dependency management. Tools such as dbt and Airflow may be appropriate depending on the stack."),
    numbered(
      "Data quality and governance. Ask how they detect drift, verify source-to-target completeness, document lineage and apply access controls to sensitive datasets. For downstream AI features, plan interfaces with ",
      { a: "generative AI and LLM engineering teams", href: L.genAiTalent },
      ".",
    ),
    numbered("Performance and cost management. A senior hire should understand warehouse sizing, partitioning, compute utilization, workload isolation and how to explain trade-offs."),
    h2("Questions that expose practical experience"),
    p("\"A dashboard suddenly shows a 20% revenue increase, but the finance team doubts it. Where do you investigate?\" Listen for source changes, duplication, joins, late data, lineage and validation."),
    p("\"A daily pipeline repeatedly misses its service-level target. What would you measure first?\" A good answer covers bottlenecks, retries, data volume and cost rather than immediately recommending a new platform."),
    p(
      "\"How would you migrate an established analytics workflow without breaking downstream reports?\" This is especially relevant when ",
      { a: "cloud migration engineers", href: L.cloudMigrationTalent },
      " are working on the infrastructure and ",
      { a: "SAP data specialists", href: L.sapTalent },
      " are preparing enterprise source data. The ",
      { a: "SAP data migration hiring checklist", href: L.sapMigrationPost },
      " covers what to verify before cutover.",
    ),
    h2("Choose the right data engineering hiring model"),
    p(
      "Use contract engineers for a defined migration or rebuild with clear deliverables. Consider permanent hires when the organization needs ongoing platform ownership and strong business context. Data platform leads and architects may need earlier involvement than pipeline developers. For infrastructure moves, see the ",
      { a: "cloud migration engineer hiring guide", href: L.cloudMigrationPost },
      ".",
    ),
    p(
      "Explore ",
      { a: "senior data engineering staffing", href: L.dataTalent },
      " and the broader ",
      { a: "AI and machine learning talent offering", href: L.aiMlTalent },
      " for adjacent skills. To discuss the role, share your platform, data sources, quality expectations and project timeline through ",
      { a: "TalentiFi-X hiring inquiries", href: L.startHiring },
      ".",
    ),
    h2("A data engineering hiring scorecard"),
    p("Test data modeling and SQL, batch/stream ingestion, schema evolution, orchestration, quality checks, lineage, permissions and cost controls. Ask for clear examples of idempotent processing, backfills, incident recovery and business-metric validation. Tool-specific certifications should support production evidence, which is still required."),
    h2("Example: investigate a broken revenue dashboard"),
    p("Scenario: a finance dashboard shows revenue rising 20% overnight, while source transactions remain roughly unchanged. Ask where the candidate investigates first: duplicate loads, join cardinality, currency conversion, slowly changing dimensions, late-arriving records and metric definitions. A strong answer prioritizes trustworthy diagnosis before rebuilding the entire pipeline."),
    h2("Distinguish platform depth from tool familiarity"),
    p("A strong hire can explain why they selected a warehouse or lakehouse pattern, how they backfilled historical data safely, and how they monitor pipeline freshness. Be wary of candidates who only name Snowflake, Databricks or Airflow without discussing ownership, data contracts, incident response or downstream business impact."),
  ],
  faq: faqList([
    [
      "What skills should a senior data engineer have?",
      "A senior data engineer should combine SQL, data modeling, orchestration, cloud data platforms and pipeline testing with incident response, governance and cost optimization. They should be able to explain how to recover from partial failures, handle schema changes and keep business metrics trustworthy. For role-specific technical expectations, review data engineering and cloud analytics talent.",
    ],
    [
      "What is the difference between a data engineer and an analytics engineer?",
      "A data engineer commonly owns ingestion, platform pipelines and data infrastructure reliability. An analytics engineer focuses on tested, documented and reusable business-facing data models and metrics. Responsibilities vary by organization, so describe the actual output and ownership boundaries in the job description. See the broader technical scope of data engineering recruitment.",
    ],
    [
      "How do I interview a Snowflake or Databricks data engineer?",
      "Present a broken pipeline, slow query or unexpected cost increase. Ask the candidate to inspect lineage, data freshness, join cardinality, partitioning, compute configuration and monitoring, then prioritize remediation. Follow up with trade-off questions and a test strategy to distinguish genuine production experience from familiarity with a tool interface. Align the practical assessment with data engineering hiring requirements.",
    ],
    [
      "Should I hire a contract data engineer or a permanent employee?",
      "Contract data engineers can be effective for a time-boxed warehouse migration, connector implementation or pipeline rebuild, especially when milestones and documentation are clear. Permanent hires suit ongoing ownership of data quality, access policies, observability and evolving business models. A blended team can work if handover accountability is explicit. For contract or permanent options, explore specialist data engineering staffing.",
    ],
    [
      "How can data engineers support generative AI projects?",
      "Data engineers can build reliable ingestion for documents and structured data, manage freshness and permissions, and establish lineage and quality checks for retrieval. That work helps generative AI systems use current, governed information. LLM evaluation and model behavior still require complementary applied AI expertise. Where the AI application also needs model-level expertise, consider generative AI and LLM specialists.",
    ],
  ]),
};

// ---------------------------------------------------------------------------
// 6. How to Hire DevSecOps Engineers: Skills & Interview Guide
// ---------------------------------------------------------------------------

const devSecOps = {
  title: "How to Hire DevSecOps Engineers: Skills, Interview Questions and a Practical Scorecard",
  slug: "how-to-hire-devsecops-engineers",
  category: "Tech Hiring",
  tags: ["DevSecOps", "CI/CD security", "Cloud security", "Technical interviews"],
  publishedAt: "2026-12-11T09:00:00.000Z",
  metaTitle: "How to Hire DevSecOps Engineers: Skills & Interview Guide",
  metaDescription: "Learn how to hire DevSecOps engineers: evaluate CI/CD security, cloud IAM, IaC, containers and real-world skills with interview questions and a scorecard.",
  imageAlt: "Two colleagues reviewing security checkpoints on a pipeline diagram beside a laptop and a security key",
  introduction: "Hiring a DevSecOps engineer starts with one question: what security work must become part of your software delivery process? Strong candidates can secure a CI/CD pipeline, manage cloud and container risks, and help developers fix meaningful findings without turning every release into a security review meeting. This guide explains how to define the role, assess real hands-on ability and select the right hiring model.",
  body: [
    p(
      "If your team is already defining the vacancy, explore TalentiFi-X's ",
      { a: "DevSecOps engineer hiring service", href: L.devSecOpsTalent },
      " for role requirements across India and the USA.",
    ),
    h2("What does a DevSecOps engineer actually own?"),
    p("DevSecOps engineers make security controls repeatable inside the workflows that build and deploy software. Their job is not simply to run vulnerability scanners. They design where checks belong, decide when a finding should block delivery, reduce false positives, make fixes actionable and maintain the controls as platforms change."),
    p("Depending on the team, ownership can include code and dependency checks, secrets protection, infrastructure-as-code policy, container image scanning, workload identity, build provenance and runtime feedback. The most useful hiring brief names the systems, repositories and cloud accounts the engineer will own instead of requiring an unrealistic checklist of every security tool."),
    p(
      "For teams hiring across platform engineering and production operations as well, see the broader ",
      { a: "Cloud & DevOps talent specializations", href: L.cloudTalent },
      ". If a cloud move is also in scope, see the ",
      { a: "cloud migration engineer hiring guide", href: L.cloudMigrationPost },
      ".",
    ),
    h2("Step 1: Define the security problem before the job title"),
    p("A DevSecOps hire is most effective when the role is tied to a measurable operating problem. Write down the pipeline and cloud landscape, then specify the control or developer behavior you want to improve."),
    table([
      ["Existing problem", "What the DevSecOps engineer should deliver"],
      ["Critical findings discovered only before release", "Automated earlier checks, agreed triage and exception handling"],
      ["Leaked secrets in repositories or builds", "Secret detection plus rotation and short-lived pipeline credentials"],
      ["Risky Terraform or cloud configurations", "Policy checks in pull requests with owner-friendly remediation"],
      ["Containers deployed without provenance", "Image scanning, provenance or signing controls appropriate to risk"],
      ["Too many ignored alerts", "Severity-based gates, tuned noise and clear developer feedback"],
    ]),
    p("Example brief: \"Within the first quarter, protect our GitHub Actions and Terraform deployment path with secret scanning, identity controls, actionable IaC policies and a documented exception process.\" This is a clearer test of fit than \"must know GitHub, AWS, Kubernetes, Terraform and 15 scanning tools.\""),
    h2("Step 2: Assess the six skills that matter in production"),
    h3("1. CI/CD security and developer experience"),
    p("Ask candidates to explain a pipeline they changed themselves. Which checks ran on a pull request, build or deployment? What did they make blocking, and what remained advisory? Strong engineers understand feedback latency and why a noisy gate will eventually be bypassed."),
    h3("2. Cloud IAM and secrets management"),
    p("Candidates should explain least-privilege permissions, workload identity or short-lived credentials, secrets rotation and what they would do after a credential leak. Prefer concrete account and pipeline examples over broad claims of being \"cloud security certified.\""),
    h3("3. Infrastructure as code controls"),
    p("Look for experience reviewing Terraform or similar infrastructure definitions, building reusable policies and integrating tools such as Checkov, Trivy config or OPA into change reviews. The important evidence is how unsafe defaults were prevented without creating endless exceptions."),
    h3("4. Containers and Kubernetes security"),
    p("Assess image base-layer decisions, dependency and image scans, admission controls, service-account privileges and runtime visibility. For a Kubernetes-heavy environment, probe how the candidate coordinates with platform owners during deployments and incidents."),
    h3("5. Software supply chain visibility"),
    p(
      "The candidate should understand ",
      { a: "software bills of materials (SBOMs)", href: L.cisaSbom },
      ", dependency pinning, artifact provenance and signing at the level your business needs. These practices help a team explain what was built and how it reached production; possessing a tool alone is not proof of an effective control.",
    ),
    h3("6. Communication and risk prioritization"),
    p("Ask for an example where the engineer negotiated a control change with developers, handled an urgent exception or turned a difficult finding into a practical fix. Technical accuracy matters, but adoption depends on trust and clarity."),
    p(
      "Security platform questions sometimes require another specialist. For a broader comparison of roles, consult ",
      { a: "cybersecurity talent recruitment", href: L.cyberTalent },
      " alongside DevSecOps hiring.",
    ),
    h2("Step 3: Give candidates one practical work-sample exercise"),
    p("A short, controlled exercise can provide stronger evidence than tool-name quizzes. Use a fictional project or a sanitized demonstration repository. Do not ask applicants to access live credentials, sensitive company data or production infrastructure."),
    p("Sample scenario: a team deploys a containerized API through GitHub Actions into AWS using Terraform. A pull request changes an S3 bucket policy, adds a third-party dependency and introduces a hard-coded token. The candidate receives a simplified pipeline definition, relevant Terraform and container configuration, and an incident note."),
    p("Ask the candidate to: (1) rank the risks and explain their impact, (2) sketch where checks should run, (3) propose a remediation for the credential and cloud policy, (4) distinguish blocking failures from tracked exceptions, and (5) explain how they would roll out the change to developers. A written discussion or review session may be sufficient; avoid demanding several hours of unpaid implementation."),
    p("Listen for trade-offs. A good answer does not block every issue regardless of context. It accounts for exploitability, exposure, deployment risk, developer feedback speed and ownership after the first rollout."),
    h2("Step 4: Use a DevSecOps interview scorecard"),
    p("Score all candidates against the same job-relevant criteria, using evidence from their work examples and the exercise. The following weights are an illustrative starting point; adjust them to the role rather than treating them as a universal industry standard."),
    table([
      ["Criterion", "Illustrative weight", "Evidence to request"],
      ["CI/CD implementation", "25%", "A pipeline they designed or changed, including gate placement and latency"],
      ["Cloud IAM and secrets", "20%", "Least privilege, credential handling and an incident response example"],
      ["IaC and containers", "20%", "A prevention policy, image or workload control actually deployed"],
      ["Triage and supply chain", "15%", "Finding prioritization, provenance or SBOM decisions"],
      ["Developer collaboration", "20%", "An adoption story, exception process and measured follow-up"],
    ]),
    p("Use a consistent scale from 1 to 5 and record a short evidence note for every score. For example, 1 = no relevant example, 3 = credible implementation with some guidance, 5 = owned the design, rollout and measured improvement. Avoid rewarding a candidate for naming a specific brand of tool unless that tool is required by the environment."),
    h2("Step 5: Ask interview questions that reveal real ownership"),
    numbered("Where did you put secret, dependency and IaC checks in your last pipeline, and why?"),
    numbered("Tell us about a security gate that generated too many false positives. What did you tune or remove?"),
    numbered("How would you respond if a deployment token were committed to a public repository?"),
    numbered("What controls would you prioritize for Kubernetes workloads running in a new cloud account?"),
    numbered("If a critical scanner finding delays a release, who decides the exception and how is it recorded?"),
    numbered("How do you explain an SBOM or signed build to an engineering leader who needs evidence for a customer review?"),
    numbered("What did you measure after rolling out security automation: fewer exploitable issues, faster remediation, reduced noise or adoption by teams?"),
    p("Answers should describe a system, the engineer's own contribution, a decision they made and what happened afterward. When answers only list products without explaining trade-offs, ask a follow-up about implementation."),
    p(
      "For hiring beyond security-specific roles, TalentiFi-X's ",
      { a: "guide to hiring DevOps and cloud engineers", href: L.devOpsGuide },
      " explains how to assess broader platform ownership.",
    ),
    h2("Step 6: Avoid these DevSecOps hiring mistakes"),
    p("First, do not combine DevSecOps, incident response, enterprise GRC, cloud architecture and penetration testing into one vague position. These are connected disciplines, not automatically one job. Second, avoid assessing candidates solely through certificates or a checklist of tools. Third, do not ignore developer relationships: security that is routinely bypassed is ineffective. Finally, define the level of decision-making authority. A senior engineer who cannot change policy or deployment workflows may be unable to deliver the intended result."),
    h2("Step 7: Choose contract, contract-to-hire or permanent DevSecOps staffing"),
    p("A contract engineer can be a good choice for a defined rollout, such as securing deployment pipelines before an audit or introducing infrastructure policy checks. Contract-to-hire provides time to evaluate collaboration with developers and ownership of ongoing controls. Permanent hiring is often the better fit when security automation is a core capability that needs maintenance as applications and platforms evolve."),
    p(
      "For help defining the engagement structure, review ",
      { a: "Cloud & DevOps staffing services", href: L.cloudStaffing },
      ". For a role-specific shortlist, use the ",
      { a: "DevSecOps hiring page", href: L.devSecOpsTalent },
      " to describe your technology stack, locations and expected outcomes.",
    ),
    h2("DevSecOps versus cloud security engineer: which do you need?"),
    p("DevSecOps work is usually closest to the software delivery path: source, build, dependencies, infrastructure definition and deployment controls. A cloud security engineer typically focuses more on identity, configurations, networking, threat detection and overall cloud posture. The responsibilities can overlap. The correct choice depends on whether your immediate problem is insecure releases, risky cloud environments or both."),
    p(
      "If the larger requirement involves multiple security functions rather than one pipeline owner, explore ",
      { a: "TalentiFi-X cybersecurity talent", href: L.cyberTalent },
      " before finalizing the title.",
    ),
    h2("How TalentiFi-X can support DevSecOps hiring in India and the USA"),
    p("TalentiFi-X supports companies hiring technology professionals in India and the USA. Its current DevSecOps service page covers contract, contract-to-hire, direct hire and executive search, with a focus on interview-ready candidates who have secured real cloud and CI/CD environments. A useful first conversation should specify your repositories, deployment platform, cloud provider, security priorities, working arrangement and timeline."),
    p(
      "Ready to discuss an opening? Explore ",
      { a: "hire DevSecOps engineers", href: L.devSecOpsTalent },
      " or ",
      { a: "start a hiring conversation", href: L.startHiring },
      ".",
    ),
    p(
      "Security should be part of every release, not a final checkpoint. Define the ownership you need, assess real implementation experience and ",
      { a: "talk to TalentiFi-X about DevSecOps engineers", href: L.devSecOpsTalent },
      " for your cloud and CI/CD environment.",
    ),
  ],
  faq: faqList([
    [
      "How do I hire a DevSecOps engineer?",
      "Start by defining the pipeline or cloud-security outcome the engineer will own. Assess hands-on CI/CD changes, secrets management, cloud IAM and the ability to work with developers, then use a consistent scenario-based interview. TalentiFi-X's DevSecOps hiring service outlines the roles and engagement options available.",
    ],
    [
      "What are the most important DevSecOps engineer skills?",
      "Practical skills include CI/CD security, infrastructure-as-code checks, cloud identity, secrets management, container security and prioritized vulnerability remediation. The right weighting depends on your environment. For adjacent engineering responsibilities, see Cloud & DevOps talent.",
    ],
    [
      "What DevSecOps interview questions should I ask?",
      "Ask candidates to explain a real pipeline they secured, a noisy scanner they tuned, a leaked credential they would rotate and a security exception they negotiated. Ask what they personally implemented and what improved. For comparison with general cloud roles, use the DevOps and cloud hiring guide.",
    ],
    [
      "What is the difference between DevSecOps and cloud security?",
      "DevSecOps integrates security into build and release workflows, while cloud security commonly covers identity, configuration, network and workload protection across cloud environments. Many businesses need a mix. The cybersecurity talent page can help frame broader security-role requirements.",
    ],
    [
      "Should I hire a DevSecOps engineer on contract or permanently?",
      "Use a contract for a defined pipeline-hardening or cloud-policy project. Permanent hiring is more suitable when one person must own security automation and developer enablement over time. Contract-to-hire can assess team fit before conversion. Review Cloud & DevOps staffing options for the related engagement models.",
    ],
    [
      "Can a DevOps engineer do DevSecOps work?",
      "Sometimes, if the engineer has real security-design experience beyond running CI/CD. Do not assume every DevOps engineer understands IAM, secrets, container hardening and vulnerability triage. Compare the responsibilities in the DevOps and cloud hiring article and the DevSecOps talent profile.",
    ],
    [
      "How can I test DevSecOps skills without giving a take-home project?",
      "Use a guided review lasting 30 to 45 minutes with a fictional pipeline, Terraform change and hard-coded secret. Ask the applicant to prioritize risks, design controls and describe rollout trade-offs. Align the exercise with the responsibilities described on the DevSecOps engineers page.",
    ],
    [
      "Can TalentiFi-X help U.S. businesses hire DevSecOps engineers in India?",
      "TalentiFi-X states that it supports DevSecOps hiring in both India and the USA. Provide the cloud platform, locations, working-hour overlap and required security ownership so the hiring model can be scoped. Use Start Hiring to send a requirement.",
    ],
  ]),
};

const BATCH = [cloudMigration, fullStack, sapMigration, generativeAi, dataEngineering, devSecOps];

const POSTS = BATCH.filter((post) => !ONLY || post.slug === ONLY);
if (POSTS.length === 0) throw new Error("No post with slug " + ONLY);

// ---------------------------------------------------------------------------
// Pre-flight checks (read-only, including for --dry-run)
// ---------------------------------------------------------------------------

const UK_SPELLING =
  /\b(?:(?:anonym|author|custom|final|maxim|minim|optim|organ|priorit|recogn|special|standard|util)is(?:e[sd]?|ing|ations?)|analys(?:e[sd]?|ing)|programmes?|behaviours?|colours?|centres?|modelling|modelled|favourites?|labour|enquir(?:y|ies)|artefacts?|licences?)\b/i;
const RANGE = /\b\d+\s*-\s*\d+\b/;
const SOURCE_LABEL = /\((?:Gartner\b|AIHR\b|ChatGPT\b|Source:)|\[source\b/i;
const LINKS = new Set(Object.values(L));
const selectedPaths = new Set(POSTS.map((post) => "/blog/" + post.slug));
const batchPaths = new Set(BATCH.map((post) => "/blog/" + post.slug));
const expectedDays = ["14", "07", "08", "09", "10", "11"];
const expectedTables = [0, 0, 0, 0, 0, 2];
const expectedFaqs = [5, 5, 5, 5, 5, 8];
const topics = [
  /\bcloud migration\b/i,
  /\bfull[- ]stack\b.*\bsaas\b|\bsaas\b.*\bfull[- ]stack\b/i,
  /\bSAP\b.*\bmigration\b/i,
  /\bgenerative AI\b|\bLLMs?\b/i,
  /\bdata engineer(?:s|ing)?\b/i,
  /\bDevSecOps\b|\bDevOps and Cloud Engineers\b/i,
];

function webpDimensions(image) {
  if (image.length < 30 || image.toString("ascii", 0, 4) !== "RIFF" || image.toString("ascii", 8, 12) !== "WEBP") {
    return [];
  }
  const chunk = image.toString("ascii", 12, 16);
  if (chunk === "VP8 ") return [image.readUInt16LE(26) & 0x3fff, image.readUInt16LE(28) & 0x3fff];
  if (chunk === "VP8X") return [1 + image.readUIntLE(24, 3), 1 + image.readUIntLE(27, 3)];
  if (chunk === "VP8L") {
    const dimensions = image.readUInt32LE(21);
    return [1 + (dimensions & 0x3fff), 1 + ((dimensions >> 14) & 0x3fff)];
  }
  return [];
}

async function liveSitemap() {
  const response = await fetch(SITE + "/sitemap.xml", { signal: AbortSignal.timeout(25000) });
  if (!response.ok) throw new Error("Sitemap returned HTTP " + response.status);
  const xml = await response.text();
  const paths = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((loc) => new URL(loc[1]))
    .filter((url) => url.origin === SITE)
    .map((url) => url.pathname);
  if (!paths.length) throw new Error("The live sitemap did not contain any canonical paths");
  return new Set(paths);
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_TOKEN;
if (!projectId) throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
if (!DRY_RUN && !token) throw new Error("Missing SANITY_API_TOKEN (needs write access)");

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-03-09",
  token,
  useCdn: false,
  perspective: "raw",
});
async function run() {
  const [sitemap, existingPosts] = await Promise.all([
    liveSitemap(),
    client.fetch('*[_type == "post"]{_id,title,"slug":slug.current,category,author,publishedAt,published,noindex}'),
  ]);

  const categories = new Set(existingPosts.filter((post) => !post._id.startsWith("drafts.")).map((post) => post.category));
  const catalog = readFileSync(new URL("../src/data/content/catalog.ts", import.meta.url), "utf8");
  const catalogPaths = new Set([...catalog.matchAll(/"((?:\/)[^"\s]*)"/g)].map((match) => match[1]));
  const prepared = [];
  let failed = batchPaths.size !== BATCH.length;

  for (const post of POSTS) {
    const index = BATCH.indexOf(post);
    const problems = [];
    const check = (ok, message) => { if (!ok) problems.push(message); };
    const bodyText = post.body.flatMap((b) =>
      b._type === "table" ? b.rows.flatMap((row) => row.cells) : [b.children.map((c) => c.text).join("")],
    );
    const faqText = post.faq.flatMap(({ question, answer }) => [question, answer]);
    const marks = post.body.flatMap((b) => b.markDefs ?? []);
    const allText = [
      post.title, post.category, AUTHOR, post.introduction, post.metaTitle,
      post.metaDescription, post.imageAlt, ...post.tags, ...bodyText, ...faqText,
    ];

    for (const text of allText) {
      check(text.trim().length > 0, "Empty text field or block");
      check(!/[^\x20-\x7e]/.test(text), "Non-ASCII copy: " + text.slice(0, 80));
      check(!/\s-|-\s|--/.test(text), "Dash used as punctuation: " + text.slice(0, 80));
      check(!RANGE.test(text), "Write numeric ranges with 'to': " + text.slice(0, 80));
      check(!/talenti[\s-]*fi[\s-]*x|\bTX\b/i.test(text.replaceAll("TalentiFi-X", "")), "Incorrect brand spelling: " + text.slice(0, 80));
      const uk = text.match(UK_SPELLING);
      check(!uk, "Use US spelling for " + uk?.[0] + ": " + text.slice(0, 80));
      check(!SOURCE_LABEL.test(text), "Unresolved source label: " + text.slice(0, 80));
    }

    for (const { href } of marks) {
      check(LINKS.has(href), "Unreviewed link " + href);
      if (href.startsWith("https://")) continue;
      if (href.startsWith("/blog/")) {
        const target = existingPosts.find((doc) =>
          doc.slug === href.slice(6) && !doc._id.startsWith("drafts.") && doc.published !== false && !doc.noindex,
        );
        const live = sitemap.has(href) || (batchPaths.has(href) && target);
        check(
          href !== "/blog/" + post.slug && (selectedPaths.has(href) || live),
          "Blog destination is missing, points to this post, or is absent from the publish batch: " + href,
        );
      } else {
        check(catalogPaths.has(href) && sitemap.has(href.split("#")[0]), "Unknown or non-live site path " + href);
      }
    }

    check(categories.has(post.category), "Category does not exist in Sanity: " + post.category);
    check(/^[a-z0-9]+(?:-[a-z0-9]+){1,7}$/.test(post.slug), "Use a short keyword slug");
    check(post.publishedAt === "2026-12-" + expectedDays[index] + "T09:00:00.000Z", "Unexpected publication timestamp");
    check(post.metaTitle.length <= 60 && !/\|\s*TalentiFi-X/i.test(post.metaTitle), "metaTitle must be at most 60 characters, without the brand suffix");
    check(post.metaDescription.length >= 120 && post.metaDescription.length <= 155, "metaDescription must be 120 to 155 characters");
    check(post.tags.length <= 4 && new Set(post.tags).size === post.tags.length, "Use up to four unique tags");
    check(post.imageAlt !== post.title, "Describe the image in its alt text");
    check(!bodyText.includes(post.introduction), "The introduction is already displayed above the body");
    check(
      !post.body.some((block) => block.style === "h1" || (
        /^h[23]$/.test(block.style) && /^(frequently asked questions|faq\b)/i.test(block.children.map((span) => span.text).join(""))
      )),
      "Use the page title and FAQ field for the H1 and FAQ",
    );
    check(post.faq.length === expectedFaqs[index], "Unexpected FAQ count");
    const tables = post.body.filter((block) => block._type === "table");
    check(tables.length === expectedTables[index], "Unexpected table count");
    for (const { rows } of tables) {
      check(rows.length > 1 && rows.every(({ cells }) => cells.length === rows[0].cells.length), "Malformed table");
    }

    const id = "post-" + post.slug;
    const existing = existingPosts.find((doc) => doc._id === id);
    const collision = existingPosts.find((doc) => doc._id !== id && doc.slug === post.slug);
    check(!collision, "Slug already belongs to a different Sanity document");
    check(existing || !sitemap.has("/blog/" + post.slug), "Slug is already live");
    if (UPDATE) {
      check(existing?.slug === post.slug, "--update requires the published document to exist");
    } else if (existing) {
      check(
        existing.slug === post.slug && existing.title === post.title &&
        existing.author === AUTHOR && existing.publishedAt === post.publishedAt,
        "Existing document differs from this batch. Use --update to preserve Studio fields.",
      );
    }

    let image;
    try {
      image = readFileSync(imagePath(post.slug));
      const [width, height] = webpDimensions(image);
      check(width === 1920 && height === 880, "Cover must be a 1920x880 WebP");
      check(image.length < 250_000, "Cover must be under 250 KB");
    } catch (error) {
      problems.push("Cannot read cover " + imageFilename(post.slug) + " (" + error.code + ")");
    }

    const words = [...bodyText, ...faqText, post.introduction].join(" ").split(/\s+/).filter(Boolean).length;
    const readTime = Math.ceil(words / 230) + " min read";
    console.log("\n" + post.slug);
    for (const candidate of existingPosts) {
      if (candidate._id !== id && candidate.slug && sitemap.has("/blog/" + candidate.slug) && topics[index].test(candidate.title)) {
        console.log("  Related live topic: /blog/" + candidate.slug);
      }
    }
    console.log(
      "  Meta title %d/60, description %d/155, %d blocks, %d tables, %d links, %d FAQs, %d words (%s)",
      post.metaTitle.length, post.metaDescription.length, post.body.length, tables.length, marks.length, post.faq.length, words, readTime,
    );
    if (problems.length) {
      failed = true;
      for (const problem of problems) console.error("  - " + problem);
    }
    prepared.push({ post, id, readTime, image });
  }

  if (failed) {
    console.error("\nRefusing to upload.");
    process.exitCode = 1;
    return;
  }
  console.log("\nAll checks passed.");
  if (DRY_RUN) return;

  // ---------------------------------------------------------------------------
  // Upload images, then publish all documents in a single transaction.
  // ---------------------------------------------------------------------------

  async function uploadMainImage(post, image) {
    const asset = await client.assets.upload("image", image, {
      filename: imageFilename(post.slug),
      contentType: "image/webp",
    });
    return { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: post.imageAlt };
  }

  const transaction = client.transaction();
  let operation = "prepare documents";
  try {
    for (const { post, id, readTime, image } of prepared) {
      operation = "upload cover for " + post.slug;
      const mainImage = await uploadMainImage(post, image);
      const content = { body: post.body, faq: post.faq, readTime, mainImage };
      if (UPDATE) {
        transaction.patch(id, (patch) => patch.set(content));
        continue;
      }
      transaction.createOrReplace({
        _id: id,
        _type: "post",
        title: post.title,
        slug: { _type: "slug", current: post.slug },
        published: true,
        author: AUTHOR,
        founderInsights: false,
        publishedAt: post.publishedAt,
        category: post.category,
        tags: post.tags,
        introduction: post.introduction,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        noindex: false,
        ...content,
      });
    }
    operation = "commit the Sanity transaction";
    await transaction.commit({ visibility: "sync" });
    for (const { post } of prepared) {
      console.log((UPDATE ? "Updated" : "Uploaded and published") + " /blog/" + post.slug);
    }
  } catch (error) {
    console.error("Unable to " + operation + ":", error.statusCode ?? error.cause?.code ?? error.name);
    process.exitCode = 1;
  }

}

await run().catch((error) => {
  console.error("Pre-flight could not complete:", error.statusCode ?? error.cause?.code ?? error.name);
  process.exitCode = 1;
});
