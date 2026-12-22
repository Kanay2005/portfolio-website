import { Fragment, type CSSProperties } from "react";

/**
 * Splits a heading into words that rise into view one after another as the
 * heading scrolls onto the screen. Without scroll-driven animation support,
 * or with reduced motion on, the words simply show.
 */
export default function RiseWords({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      {i > 0 && " "}
      <span className="rise-line">
        <span className="rise-word" style={{ "--i": i } as CSSProperties}>
          {word}
        </span>
      </span>
    </Fragment>
  ));
}
