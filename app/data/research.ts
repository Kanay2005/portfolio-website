export interface Paper {
  title: string;
  authors: string[];
  /** Must match an entry in `authors`; shown in full text colour. */
  self: string;
  venue: string;
  note?: string;
  /** Read one at a time while the figure stays pinned beside them. */
  story: string[];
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
    story: [
      "Asking models to read a satirical article as if an unreliable narrator wrote it made their explanations better in 16 of 17 comparisons.",
      "That was enough for small open models of 7 to 8 billion parameters to stand in for much larger ones.",
      "For the paper, we built a benchmark of 1,000 articles from The Betoota Advocate and The Onion.",
    ],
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
