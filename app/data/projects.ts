export interface Project {
  title: string;
  year?: string;
  /** One or two plain sentences. */
  text: string;
  image?: string;
  /** Omitted when there is nothing public to link to. */
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Ray tracer in Rust",
    year: "2025",
    text: "A multithreaded path tracer written from scratch. It renders metal, glass and textures, and runs about 7 times faster on 16 cores than on one.",
    image: "/raytracing.webp",
    link: "https://github.com/Kanay2005/ray-tracing",
  },
  {
    title: "Tetris bot",
    text: "It reads the game screen with OpenCV and decides where each piece goes. It cleared 40 lines in 15 seconds, which put it in the top 3 on the global leaderboard.",
    image: "/tetrio.webp",
  },
  {
    title: "Job ad extractor for SEEK",
    year: "2025",
    text: "An industry project where we compared three ways of pulling numbers out of job ads. My fine-tuned Pythia-160m model cut the error by over 95% compared with the baseline.",
    image: "/nlpProject.webp",
  },
  {
    title: "LedgerMind",
    year: "2025",
    text: "A tax deduction app that reads receipts and checks claims against ATO guidance. I led the six-person team for our capstone.",
  },
  {
    title: "Calorie tracker",
    text: "Estimates the calories in what you ate using Gemini. Built in a 48-hour hackathon.",
  },
  {
    title: "This website",
    text: "A static Next.js site on GitHub Pages.",
    link: "https://github.com/Kanay2005/portfolio-website",
  },
];
