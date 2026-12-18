export interface Paper {
  title: string;
  authors: string[];
  /** Must match an entry in `authors`; rendered in bold. */
  self: string;
  venue: string;
  note?: string;
  summary: string;
  image: string;
  imageAlt: string;
  links: { label: string; href: string }[];
}

export const papers: Paper[] = [
  {
    title:
      "Unreliable Narrator Framing as a Cost-effective Mechanism for Satire Explanation of Australian and American Satirical News",
    authors: ["Kanay Gupta", "David Y. Liu", "Aditya Joshi"],
    self: "Kanay Gupta",
    venue: "ALTA 2026",
    note: "First author",
    summary:
      "Asking a model to read satire as an unreliable narrator improved explanation quality in 16 of 17 comparisons, letting 7–8B open models stand in for frontier ones.",
    image: "/paper-narrator-framing.webp",
    imageAlt:
      "Figure from the paper: a Betoota Advocate article mapped to its satire target, unreliable narrator and implied author",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2610.12863" },
      { label: "Demo", href: "https://satire-explainer.onrender.com" },
      { label: "Video", href: "https://youtu.be/odQB9swiiMg" },
    ],
  },
];

/** One-line context for the research benchmark, shown under the papers. */
export const researchNote =
  "Honours thesis at UNSW, supervised by Dr. Aditya Joshi. Built on a new 1,000-article benchmark of Australian (The Betoota Advocate) and American (The Onion) satire, with an LLM-as-judge pipeline checked against three human annotators.";
