export interface Project {
  title: string;
  /** Context line under the title: role, client, or year. */
  context?: string;
  description: string;
  /** The one number that sells it. Featured projects only. */
  metric?: string;
  image?: string;
  tags: string[];
  /** Omitted when there is nothing public to link to. */
  link?: string;
  year?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Ray tracing engine in Rust",
    context: "Personal project · 2025",
    description:
      "A multithreaded path tracer written from scratch, with physically based metals and glass, texture mapping and a depth-of-field camera.",
    metric: "7.16× faster on 16 cores",
    image: "/raytracing.webp",
    tags: ["Rust", "Concurrency"],
    link: "https://github.com/Kanay2005/ray-tracing",
    featured: true,
  },
  {
    title: "Autonomous Tetris agent",
    context: "Personal project",
    description:
      "A computer vision pipeline that reads the screen in real time and picks the best placement for every piece.",
    metric: "40 lines in 15 seconds, top 3 on global leaderboards",
    image: "/tetrio.webp",
    tags: ["Python", "OpenCV"],
    featured: true,
  },
  {
    title: "Job ad extractor",
    context: "Industry project for SEEK · 2025",
    description:
      "Compared three ways to extract numbers from job ads, then fine-tuned Pythia-160m with custom prediction heads on a dataset I helped annotate.",
    metric: "95%+ lower error than the scikit-learn baseline",
    image: "/nlpProject.webp",
    tags: ["Python", "PyTorch", "Hugging Face"],
    featured: true,
  },
  {
    title: "LedgerMind",
    description:
      "AI tax-deduction app with receipt extraction and ATO-grounded RAG. Led a 6-person capstone team.",
    tags: ["Python", "React", "PostgreSQL"],
    year: "2025",
  },
  {
    title: "Health tracking app",
    description:
      "Calorie tracker with a Gemini food-to-calorie estimator, built in a 48-hour hackathon.",
    tags: ["React", "Next.js"],
  },
  {
    title: "This website",
    description: "Next.js static export on GitHub Pages, linted and type checked in CI.",
    tags: ["Next.js", "Tailwind"],
    link: "https://github.com/Kanay2005/portfolio-website",
  },
];
