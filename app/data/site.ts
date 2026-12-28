export const site = {
  name: "Kanay Gupta",
  // The live address, without a trailing slash. Used for link previews.
  url: "https://kanay2005.github.io/portfolio-website",
  description:
    "Software engineering intern at ResMed and Honours Computer Science student at UNSW, researching how language models explain satire.",
  /** Paragraphs under the name. Plain text, first person. */
  intro: [
    "I work at ResMed in Sydney as a software engineering intern, and I'm finishing Advanced Computer Science (Honours) at UNSW.",
  ],
  /** Short facts under the intro, each a big value and a small label. */
  facts: [
    { value: "40+", label: "changes shipped at ResMed" },
    { value: "ALTA 2026", label: "first-author paper" },
    { value: "WAM 87", label: "Dean's Honours List 2023" },
  ],
  email: "kanayg@icloud.com",
  linkedin: "https://linkedin.com/in/kanay-gupta",
  github: "https://github.com/Kanay2005",
  resume: "/Resume.pdf",
  profileImage: "/profilePicture.webp",
  /** 1200 x 630 picture shown when the site is shared. A PNG, since not every app shows WebP. */
  previewImage: "/preview.png",
} as const;
