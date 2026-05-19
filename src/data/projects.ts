export type Project = {
  slug: string;
  title: string;
  roleLabel: string;
  shortDescription: string;
  problemStatement: string;
  roleBreakdown: string;
  executionStrategy: string[];
  techStack: string[];
  outcome: string;
  links: {
    github: string;
    demo: string;
  };
};

export const projects: Project[] = [
  {
    slug: "git-tracker-system",
    title: "Git Tracker System",
    roleLabel: "PM + Dev",
    shortDescription:
      "A workflow-focused tracking system for managing repository activity and delivery progress across teams.",
    problemStatement:
      "Engineering leads lacked a unified view of commit progress, sprint movement, and delivery blockers across multiple repositories.",
    roleBreakdown:
      "PM + Dev: Defined delivery milestones, coordinated execution with contributors, and implemented the core dashboard and activity flows.",
    executionStrategy: [
      "Mapped stakeholder reporting requirements into actionable user stories.",
      "Planned sprint cycles around incremental dashboard releases.",
      "Built repository activity modules with clear performance goals.",
      "Validated progress visibility with weekly team feedback loops.",
    ],
    techStack: ["React", "Next.js", "TypeScript", "REST APIs"],
    outcome:
      "Improved project transparency and made sprint-level delivery status easier for both technical and non-technical stakeholders to track.",
    links: {
      github: "#",
      demo: "#",
    },
  },
  {
    slug: "ppt-generator-tool",
    title: "PPT Generator Tool",
    roleLabel: "PM",
    shortDescription:
      "An automation tool designed to streamline presentation creation and reduce manual reporting overhead.",
    problemStatement:
      "Teams spent significant time manually preparing recurring presentation decks for updates, reducing time available for strategic work.",
    roleBreakdown:
      "PM: Owned requirements gathering, prioritized automation scope, and coordinated implementation timelines with engineering stakeholders.",
    executionStrategy: [
      "Defined template standards with business and delivery teams.",
      "Broke down automation roadmap into phased releases.",
      "Aligned stakeholders on acceptance criteria and reporting outputs.",
      "Tracked adoption metrics to guide iteration priorities.",
    ],
    techStack: ["Automation Pipeline", "Template Engine", "Data Mapping"],
    outcome:
      "Reduced repetitive reporting effort and enabled faster preparation of professional project update decks.",
    links: {
      github: "#",
      demo: "#",
    },
  },
  {
    slug: "intern-finder-platform",
    title: "Intern Finder Platform",
    roleLabel: "PM + Coordinator",
    shortDescription:
      "A platform concept for sourcing and coordinating internship opportunities between learners and teams.",
    problemStatement:
      "Students and small teams lacked a structured channel to discover, evaluate, and coordinate internship opportunities efficiently.",
    roleBreakdown:
      "PM + Coordinator: Structured partnership workflows, coordinated candidate matching criteria, and supported product delivery alignment.",
    executionStrategy: [
      "Researched matching pain points for candidates and host teams.",
      "Designed onboarding and coordination workflow checkpoints.",
      "Prioritized MVP features for discovery, matching, and updates.",
      "Coordinated cross-functional feedback to refine usability.",
    ],
    techStack: ["React", "Next.js", "TypeScript", "API Integrations"],
    outcome:
      "Created a clear operational model for internship sourcing and coordination with a scalable digital product direction.",
    links: {
      github: "#",
      demo: "#",
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
