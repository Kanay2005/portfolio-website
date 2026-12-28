export interface Project {
  title: string;
  year?: string;
  /** One or two plain sentences. */
  text: string;
  image?: string;
  /** What the image shows, for screen readers. */
  imageAlt?: string;
  /** "contain" for images with a white background that shouldn't be cropped. */
  imageFit?: "cover" | "contain";
  /** "render" makes the image sharpen in steps as it scrolls into view. */
  imageEffect?: "render";
  /** Omitted when there is nothing public to link to. */
  link?: string;
  /** Featured projects get a large image; the rest are short rows. */
  featured?: boolean;
  /** The part of `text` to show in bold, usually the headline result. */
  highlight?: string;
  /** Main tools used, shown in small type under the title. */
  stack?: string[];
  /** A headline number for a featured project without an image. */
  stat?: { value: string; label: string };
}

export const projects: Project[] = [
  {
    title: "Ray tracer in Rust",
    stack: ["Rust", "Multithreading"],
    year: "2025",
    text: "A multithreaded path tracer written from scratch. It renders metal, glass and textures, and runs about 7 times faster on 16 cores than on one.",
    image: "/raytracing.webp",
    imageAlt:
      "Path-traced render of dozens of coloured matte, metal and glass spheres on a grey floor, with a large glass sphere in front",
    imageEffect: "render",
    link: "https://github.com/Kanay2005/ray-tracing",
    featured: true,
    highlight: "about 7 times faster on 16 cores",
  },
  {
    title: "Job ad extractor for SEEK",
    stack: ["Python", "PyTorch", "Hugging Face", "scikit-learn", "Gemini API"],
    year: "2025",
    text: "An industry project where we compared three ways of pulling numbers out of job ads. My fine-tuned Pythia-160m model cut the error by over 95% compared with the baseline.",
    featured: true,
    highlight: "cut the error by over 95%",
    stat: { value: "95%+", label: "less error than the baseline" },
  },
  {
    title: "Tetris bot",
    stack: ["OpenCV"],
    text: "It reads the game screen with OpenCV and decides where each piece goes. It cleared 40 lines in 15 seconds, which put it in the top 3 on the global leaderboard.",
  },
  {
    title: "LedgerMind",
    stack: ["Python", "React Native", "PostgreSQL", "Docker", "OpenAI API", "RAG"],
    year: "2025",
    text: "A tax deduction app that reads receipts and checks claims against ATO guidance. I led the six-person team for our capstone.",
  },
  {
    title: "Calorie tracker",
    stack: ["Gemini API"],
    text: "Uses Gemini to estimate the calories in a meal. Built in a 48-hour hackathon.",
  },
];
