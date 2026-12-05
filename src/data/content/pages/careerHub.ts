import type { ContentPage } from "../types";

/**
 * The career guides hub (December 2026): an index of the interview question and
 * "how to become" guides for technology professionals, grouped by field. It is
 * written for candidates, so its actions point at the talent network.
 */
export const CAREER_HUB_PAGES: ContentPage[] = [
  {
    id: "hub-careers",
    kind: "hub",
    path: "/career-guides",
    status: "live",
    audience: "candidates",
    navLabel: "Career guides",
    summary: "Interview questions with model answers and step-by-step career paths for cloud, DevOps, data, AI, SAP, cybersecurity and QA professionals.",
    title: "Tech Career Guides and Interview Questions",
    description: "Interview questions with model answers and career path guides for DevOps, cloud, data, machine learning, SAP, cybersecurity and QA professionals.",
    primaryKeyword: "tech interview questions and career guides",
    keywords: [
      "technical interview questions",
      "interview questions and answers",
      "how to become a devops engineer",
      "how to become a data engineer",
      "sap interview questions",
      "it career guides",
    ],
    topics: ["Interview preparation", "Career paths", "Cloud and DevOps", "Data and AI", "SAP", "Security and QA"],
    eyebrow: "Career guides",
    h1: "Career guides and interview questions for technology professionals",
    lead: "Prepare for the interview, or plan the move into a new role.",
    intro: [
      "These guides cover the questions technical interviewers ask for cloud, DevOps, data, AI, SAP, cybersecurity and QA roles, with model answers, plus the skills, projects and certifications that lead into each role.",
      "Each interview guide follows the usual order of a hiring loop, from fundamentals to senior scenario questions, and notes what a strong answer shows. Each career guide sets out a learning path and the projects that convince a hiring manager. When you are ready for your next role, [join the TalentiFi-X talent network](/join-our-network) so our recruiters can match you with relevant openings.",
    ],
    secondaryAction: { href: "/jobs", label: "Jobs at TalentiFi-X" },
    sections: [
      {
        heading: "Cloud and DevOps",
        blocks: [{ type: "pageLinks", ids: ["career-devops-interview", "career-kubernetes-interview", "career-aws-interview", "career-become-devops", "career-become-cloud"] }],
      },
      {
        heading: "Data, machine learning and generative AI",
        blocks: [
          {
            type: "pageLinks",
            ids: [
              "career-data-engineer-interview",
              "career-ml-engineer-interview",
              "career-mlops-interview",
              "career-genai-interview",
              "career-become-data-engineer",
              "career-become-ml-engineer",
            ],
          },
        ],
      },
      {
        heading: "SAP and ERP",
        blocks: [
          {
            type: "pageLinks",
            ids: ["career-sap-fico-interview", "career-sap-abap-interview", "career-sap-s4hana-interview", "career-become-sap-fico", "career-become-sap-abap"],
          },
        ],
      },
      {
        heading: "Cybersecurity and quality engineering",
        blocks: [
          {
            type: "pageLinks",
            ids: ["career-cybersecurity-interview", "career-qa-automation-interview", "career-become-cybersecurity", "career-become-qa-automation"],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How should I use an interview question guide?",
        answer:
          "Read the model answer only after you have answered the question aloud yourself. Then compare the two, note what you missed, and practice again a day later. Interviewers care more about your reasoning and real examples than about a memorized script.",
      },
      {
        question: "Are the questions the same at every company?",
        answer:
          "No. Interview loops vary by company, seniority and team, so treat each guide as a map of the topics that come up most often rather than a list of exact questions. Read the job description closely and weight your preparation toward the tools it names.",
      },
      {
        question: "What is the TalentiFi-X talent network?",
        answer:
          "It is a registration form where technology professionals share their skills, experience, preferences and CV so TalentiFi-X recruiters can consider them for relevant roles. Registering is not an application to a named vacancy, and it does not guarantee an interview.",
      },
      {
        question: "Where are the open roles?",
        answer:
          "The jobs page lists open roles at TalentiFi-X itself. To be considered for the other technology roles TalentiFi-X recruits for, register your profile with the talent network.",
      },
    ],
    cta: {
      heading: "Ready for your next technology role",
      text: "Share your skills, experience and preferences once, and TalentiFi-X recruiters can match you with roles that fit the work you want to do.",
      button: "Join our talent network",
      href: "/join-our-network",
    },
    related: [],
    relatedPosts: [],
    updated: "2026-12-06",
  },
];
