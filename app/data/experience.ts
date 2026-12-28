export interface Experience {
  place: string;
  role: string;
  period: string;
  /** Short paragraphs, written as prose rather than bullet points. */
  text: string[];
}

export const experience: Experience[] = [
  {
    place: "ResMed",
    role: "Software engineering intern",
    period: "May 2026 to now",
    text: [
      "I work on the platform that ResMed's product and testing teams use to simulate their connected CPAP and ventilator devices. So far I've shipped over 40 changes across the Java Spring Boot API, the Angular portal and a Python MCP server. I also helped move the portal and API from ECS onto shared Kubernetes, updating the Helm, Terraform and GitHub Actions pipelines.",
    ],
  },
  {
    place: "UNSW",
    role: "Bachelor of Advanced Computer Science (Honours)",
    period: "2023 to 2026",
    text: [
      "I've focused on AI and systems, with courses in machine learning, natural language processing, computer networks, operating systems, security engineering and Rust.",
      "My honours thesis, supervised by Dr. Aditya Joshi, asks whether language models can explain satire rather than just spot it. I built the benchmark, the prompting method and a scoring pipeline checked against three human annotators. It became my ALTA 2026 paper.",
    ],
  },
  {
    place: "Cluey Learning",
    role: "HSC maths tutor",
    period: "Apr 2023 to May 2026",
    text: [
      "I tutored 15 students from Year 9 to Year 12, in everything from Mathematics Standard to Mathematics Extension 1. My long-term students lifted their grades by over 20% on average.",
      "I wrote a learning plan for each student, and gave my supervisors feedback on the curriculum that went into improving the course materials.",
    ],
  },
];
