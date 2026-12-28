export interface Experience {
  place: string;
  role: string;
  period: string;
  /** A sentence or two, written as prose rather than bullet points. */
  text: string;
  /** Main tools, shown as small tags. */
  stack?: string[];
}

export const experience: Experience[] = [
  {
    place: "ResMed",
    role: "Software engineering intern",
    period: "May 2026 to now",
    stack: ["Java", "Spring Boot", "Angular", "Python", "Kubernetes", "Helm", "Terraform", "GitHub Actions"],
    text: "I work on the platform that ResMed's product and testing teams use to simulate their connected CPAP and ventilator devices. So far I've shipped over 40 changes across the Java Spring Boot API, the Angular portal and a Python MCP server. I also helped move the portal and API from ECS onto shared Kubernetes, updating the Helm, Terraform and GitHub Actions pipelines.",
  },
  {
    place: "UNSW",
    role: "Bachelor of Advanced Computer Science (Honours)",
    period: "2023 to 2026",
    text: "My honours thesis, supervised by Dr. Aditya Joshi, became the paper below.",
  },
  {
    place: "Cluey Learning",
    role: "HSC maths tutor",
    period: "Apr 2023 to May 2026",
    text: "I tutored 15 students from Year 9 to Year 12.",
  },
];
