export const profile = {
  name: "Vladyslav Kutuzov",
  initials: "VK",
  title: "Senior Product & Program Manager",
  tagline:
    "I turn ambiguous goals into shipped products at scale — aligning people, scope and timelines around outcomes that matter.",
  about: [
    "I am a senior product and program manager with 10+ years of experience leading cross-functional teams in software and digital products, including time at Snap Inc. (Snapchat) working on products used by hundreds of millions of people. My work sits at the intersection of strategy and execution: defining the right roadmap, protecting focus, and removing whatever blocks the team.",
    "At Snap I helped lead large-scale initiatives across discovery and engagement, coordinating across engineering, design, data and policy teams in a big-tech environment. Before that I led product launches used by millions, rebuilt delivery processes that cut cycle time by a third, and grew teams from 4 to 25 people. I believe great management is less about control and more about clarity — clear priorities, clear ownership, clear feedback.",
    "Outside of work I mentor early-career PMs, run a local agile meetup, and cycle long distances to think through hard problems.",
  ],
  email: "vladyslav.kutuzov@example.com",
  phone: "+1 (555) 014-2830",
  location: "Berlin, Germany",
  linkedin: "https://www.linkedin.com/in/vladyslav-kutuzov",
  github: "https://github.com/vkutuzov",
};

export const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "40+", label: "Projects delivered" },
  { value: "25", label: "People led at peak" },
  { value: "98%", label: "On-time delivery rate" },
];

export type Achievement = {
  metric: string;
  title: string;
  description: string;
  year: string;
  tag: string;
};

export const achievements: Achievement[] = [
  {
    metric: "100M+",
    title: "Snapchat discovery feature",
    description:
      "Led product delivery for a discovery and engagement feature at Snap Inc. (Snapchat), reaching over 100 million users.",
    year: "2023",
    tag: "Product",
  },
  {
    metric: "2M+",
    title: "Flagship mobile app launch",
    description:
      "Led end-to-end delivery of a consumer app from discovery to launch — now used by over 2 million people with a 4.7-star rating.",
    year: "2021",
    tag: "Product",
  },
  {
    metric: "-35%",
    title: "Agile transformation",
    description:
      "Restructured delivery across 5 squads: shorter cycles, predictable sprints, and a 35% reduction in lead time.",
    year: "2023",
    tag: "Delivery",
  },
  {
    metric: "$4.2M",
    title: "Portfolio management",
    description:
      "Owned a product portfolio spanning 3 regions and 12 initiatives, keeping every project within budget and on schedule.",
    year: "2023",
    tag: "Strategy",
  },
  {
    metric: "12",
    title: "Team building & mentorship",
    description:
      "Built and mentored a 12-person cross-functional team; 4 members were promoted within two years.",
    year: "2022",
    tag: "Leadership",
  },
  {
    metric: "-22%",
    title: "Churn reduction program",
    description:
      "Designed a new onboarding journey with design and data teams, cutting 90-day churn by 22%.",
    year: "2022",
    tag: "Growth",
  },
  {
    metric: "15+",
    title: "Industry speaking",
    description:
      "Speaker at product and agile conferences on delivery metrics, remote team management, and discovery practices.",
    year: "2021",
    tag: "Community",
  },
];

export const awards = [
  { name: "Manager of the Year", source: "Novatech Solutions", year: "2023" },
  { name: "Agile Leader of the Year", source: "PMI Germany Chapter", year: "2021" },
  { name: "Innovation Award", source: "BrightPath Digital", year: "2019" },
];

export const certifications = [
  "PMP — Project Management Professional",
  "Professional Scrum Master I (PSM I)",
  "Lean Six Sigma Green Belt",
  "Google Project Management Certificate",
];

export type Job = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Senior Product Manager",
    company: "Snap Inc. (Snapchat)",
    period: "2021 — Present",
    points: [
      "Drive product strategy for large-scale discovery and engagement features used by hundreds of millions of people.",
      "Coordinate cross-functional programs across engineering, design, data and policy in a big-tech environment.",
      "Own roadmap prioritization and delivery for a team of 3 squads, keeping release cadence predictable.",
    ],
  },
  {
    role: "Senior Product Manager",
    company: "Novatech Solutions",
    period: "2018 — 2021",
    points: [
      "Owned roadmap and delivery for the consumer mobile portfolio (2M+ MAU).",
      "Run discovery-to-launch process across 3 squads; 98% on-time delivery.",
      "Partner with exec team on quarterly planning and budget allocation.",
    ],
  },
  {
    role: "Project Manager",
    company: "BrightPath Digital",
    period: "2017 — 2021",
    points: [
      "Delivered 20+ client projects in fintech and e-commerce, on time and on budget.",
      "Introduced agile delivery practices, cutting average cycle time by 30%.",
      "Managed vendors, contracts and stakeholder communications end-to-end.",
    ],
  },
  {
    role: "Delivery Team Lead",
    company: "Orbit Software",
    period: "2014 — 2017",
    points: [
      "Led a 6-person delivery team building internal SaaS tools.",
      "Owned sprint planning, release management and incident follow-ups.",
      "Grew team from 3 to 6 and reduced production incidents by 40%.",
    ],
  },
];

export const skillGroups = [
  {
    name: "Leadership",
    skills: ["Team building", "Mentoring", "Stakeholder management", "Conflict resolution", "Hiring"],
  },
  {
    name: "Delivery",
    skills: ["Agile / Scrum / Kanban", "Roadmap planning", "Risk management", "Budgeting", "OKRs"],
  },
  {
    name: "Tools",
    skills: ["Jira", "Notion", "Asana", "MS Project", "Figma", "Miro"],
  },
  {
    name: "Communication",
    skills: ["Presentations", "Negotiation", "Written comms", "Public speaking", "Workshops"],
  },
];