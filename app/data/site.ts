export const site = {
  name: "Kanay Gupta",
  role: "Software Engineer · UNSW Honours CS",
  // Used by Next to resolve Open Graph image URLs to absolute ones.
  url: "https://kanay2005.github.io/portfolio-website",
  description:
    "Software engineering intern at ResMed and Honours Computer Science student at UNSW, researching how language models explain satire.",
  pitch:
    "I build cloud platforms at ResMed and research how language models explain satire.",
  status: "Open to 2027 graduate software engineering roles in Sydney",
  about: [
    "I'm a final-year Advanced Computer Science (Honours) student at UNSW, graduating in December 2026.",
    "At ResMed I work on a cloud platform that simulates connected medical devices, across a Java API, an Angular portal and Python services on Kubernetes. At UNSW I research how language models explain satire with Dr. Aditya Joshi.",
    "Away from the keyboard I play guitar, build Gundam models and go bouldering.",
  ],
  education:
    "Bachelor of Advanced Computer Science (Honours), UNSW, 2023–2026. WAM 87, Dean's Honours List 2023.",
  email: "kanayg@icloud.com",
  location: "Sydney, Australia",
  linkedin: "https://linkedin.com/in/kanay-gupta",
  github: "https://github.com/Kanay2005",
  resume: "/Resume.pdf",
  profileImage: "/profilePicture.webp",
} as const;

// Order matters: this drives the sidebar nav and its scroll-spy, and must match
// the section order in page.tsx.
export const navItems = [
  { name: "About", id: "about" },
  { name: "Research", id: "research" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
] as const;
