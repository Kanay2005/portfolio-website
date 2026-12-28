import type { CSSProperties } from "react";

/**
 * Text that types itself out, one CSS delay per letter, so it needs no script
 * and never shifts the layout. Screen readers get the plain sentence.
 */
export default function Typed({ children, speed = 45 }: { children: string; speed?: number }) {
  const words = children.split(" ");
  const starts = words.map((_, i) => words.slice(0, i).join(" ").length + (i > 0 ? 1 : 0));
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="typed" style={{ "--speed": `${speed}ms` } as CSSProperties}>
        {words.map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className="whitespace-nowrap">
              {[...word].map((letter, j) => (
                <span key={j} className="typed-letter" style={{ "--n": starts[i] + j } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
