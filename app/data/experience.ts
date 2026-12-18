export interface Experience {
  role: string;
  company: string;
  period: string;
  summary?: string;
  /** Kept to three: the résumé has the full list. */
  achievements: string[];
  tags?: string[];
  /** In-page link, e.g. to the Research section. */
  link?: { label: string; href: string };
}

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    company: "ResMed",
    period: "May 2026 – Now",
    summary:
      "Digital Platform Engineering. A cloud platform that about 18 product and testing teams use to simulate ResMed's connected CPAP and ventilator devices.",
    achievements: [
      "Shipped 40+ features, fixes and migrations across a Java REST API, an Angular portal, data generation engines and a Python MCP server.",
      "Built simulation support for a next-generation connected device launch, from remote-settings acknowledgement to schema-aware IoT routing.",
      "Moved the portal and API from ECS to shared Kubernetes (EKS) and 10+ services in US and China regions onto Envoy Gateway.",
    ],
    tags: ["Java", "TypeScript", "Angular", "Python", "Kubernetes", "Terraform", "AWS"],
  },
  {
    role: "Honours Researcher",
    company: "UNSW Computer Science and Engineering",
    period: "Feb 2026 – Now",
    summary:
      "Thesis on whether language models can explain satire, not just detect it. First-author paper at ALTA 2026.",
    achievements: [],
    tags: ["Python", "PyTorch", "Hugging Face"],
    link: { label: "See research", href: "#research" },
  },
  {
    role: "HSC Maths Tutor",
    company: "Cluey Learning",
    period: "Apr 2023 – Now",
    achievements: [
      "Tutored 15+ students from Year 9 to Year 12, with an average grade gain of over 20% for long-term students.",
    ],
  },
];
