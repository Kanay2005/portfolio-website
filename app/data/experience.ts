export interface Experience {
  place: string;
  role: string;
  period: string;
  /** A sentence or two, written as prose rather than bullet points. */
  text: string;
}

export const experience: Experience[] = [
  {
    place: "ResMed",
    role: "Software engineering intern",
    period: "May 2026 to now",
    text: "I work on the platform that ResMed's product and testing teams use to simulate their connected CPAP and ventilator devices. So far I've shipped over 40 changes across the Java API, the Angular portal and a Python MCP server, and helped move the portal and API from ECS onto shared Kubernetes.",
  },
  {
    place: "UNSW",
    role: "Honours researcher",
    period: "Feb 2026 to now",
    text: "My thesis on explaining satire, which became the paper above.",
  },
  {
    place: "Cluey Learning",
    role: "HSC maths tutor",
    period: "Apr 2023 to now",
    text: "I've tutored 15 students from Year 9 to Year 12.",
  },
  {
    place: "UNSW",
    role: "Bachelor of Advanced Computer Science (Honours)",
    period: "2023 to 2026",
    text: "WAM 87, Dean's Honours List 2023.",
  },
];
