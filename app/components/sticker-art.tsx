import type { ReactNode } from "react";

/** Sticker drawings, all made for this site. The `a-*` classes animate in globals.css. */

function Art({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** ResMed: a breathing trace on a device screen. */
export function Breath() {
  return (
    <Art>
      <clipPath id="breath-screen">
        <rect x="14" y="28" width="72" height="44" rx="5" />
      </clipPath>
      <rect x="6" y="20" width="88" height="60" rx="12" fill="var(--ink)" />
      <g clipPath="url(#breath-screen)">
        <path className="a-breath" d="M4 50q11-32 22 0t22 0t22 0t22 0t22 0t22 0t22 0" stroke="var(--green)" strokeWidth="5" />
      </g>
    </Art>
  );
}

/** UNSW: a mortarboard with a swinging tassel. */
export function Cap() {
  return (
    <Art>
      <path d="M26 50v20q24 15 48 0V50" fill="var(--blue)" />
      <path d="M50 22 94 43 50 64 6 43Z" fill="var(--blue)" />
      <g className="a-tassel">
        <path d="M50 43 82 50V70" stroke="var(--marigold)" />
        <path d="M82 70l-5 14h10Z" fill="var(--marigold)" stroke="var(--marigold)" />
      </g>
    </Art>
  );
}

/** Tutoring: a badge that runs through the four operations. */
export function Maths() {
  return (
    <Art>
      <path
        d="M50 5 60 15 74 11 78 25 92 30 87 44 95 55 85 65 85 80 70 82 61 94 49 86 35 92 28 79 14 75 17 60 6 49 16 39 16 24 31 23 38 10Z"
        fill="var(--coral)"
        strokeWidth="3"
      />
      <g strokeWidth="8">
        <path className="a-frame" d="M50 33V67M33 50H67" />
        <path className="a-frame" d="M33 50H67" />
        <path className="a-frame" d="M38 38 62 62M62 38 38 62" />
        <path className="a-frame" d="M33 50H67M50 34v.1M50 66v.1" />
      </g>
    </Art>
  );
}

/** Rust: a crab that walks sideways. */
export function Crab() {
  return (
    <Art>
      <g className="a-crab">
        <path className="a-legs" d="M26 68 14 80M36 74 28 88M74 68 86 80M64 74 72 88" />
        <g className="a-claw">
          <path d="M24 54Q10 48 12 34" />
          <path d="M12 36Q0 24 12 12L15 23 25 17Q28 32 12 36Z" fill="var(--coral)" />
        </g>
        <g className="a-claw a-claw-right">
          <path d="M76 54Q90 48 88 34" />
          <path d="M88 36Q100 24 88 12L85 23 75 17Q72 32 88 36Z" fill="var(--coral)" />
        </g>
        <path d="M40 46V34M60 46V34" />
        <ellipse cx="50" cy="60" rx="30" ry="19" fill="var(--coral)" />
        <circle cx="40" cy="31" r="6" fill="#fff" />
        <circle cx="60" cy="31" r="6" fill="#fff" />
        <path d="M41 31v.1M61 31v.1M42 63q8 7 16 0" />
      </g>
    </Art>
  );
}

/** Tetris bot: a T piece, turning. */
export function Blocks() {
  return (
    <Art>
      <g className="a-turn" fill="var(--lilac)">
        <path d="M12 37h25v25H12ZM37 37h25v25H37ZM62 37h25v25H62ZM37 62h25v25H37Z" />
      </g>
    </Art>
  );
}

/** LedgerMind: a receipt printing. */
export function Receipt() {
  return (
    <Art>
      <clipPath id="receipt-slot">
        <rect x="0" y="26" width="100" height="74" />
      </clipPath>
      <g clipPath="url(#receipt-slot)">
        <g className="a-print">
          <path d="M26 10H74V92l-8-6-8 6-8-6-8 6-8-6-8 6Z" fill="#fff" />
          <path d="M36 40H64M36 52H56M36 64H64" strokeWidth="3" />
          <path d="M54 75H64" stroke="var(--red)" />
        </g>
      </g>
      <rect x="10" y="10" width="80" height="20" rx="6" fill="var(--green)" />
      <path d="M22 20H62" />
    </Art>
  );
}

/** Calorie tracker: an apple, eaten down to the core. */
export function Apple() {
  return (
    <Art>
      <mask id="apple-bites" stroke="none">
        <rect width="100" height="100" fill="#fff" />
        <g fill="#000">
          <circle className="a-bite" cx="92" cy="58" r="21" />
          <circle className="a-bite" cx="8" cy="58" r="21" />
          <g className="a-bite">
            <circle cx="80" cy="60" r="20" />
            <circle cx="20" cy="60" r="20" />
          </g>
        </g>
      </mask>
      <path d="M50 30Q50 16 60 8" />
      <path d="M54 20Q68 8 80 16 70 28 54 20Z" fill="var(--green)" />
      <path
        mask="url(#apple-bites)"
        d="M50 32C36 22 14 28 14 54 14 78 32 94 42 94 47 94 48 91 50 91 52 91 53 94 58 94 68 94 86 78 86 54 86 28 64 22 50 32Z"
        fill="var(--coral)"
      />
    </Art>
  );
}

/** The satire paper: an unreliable narrator, whose nose gives him away. */
export function Narrator() {
  return (
    <Art>
      <circle cx="42" cy="54" r="34" fill="var(--marigold)" />
      <path d="M14 30H70M24 30V8H60V30Z" fill="var(--ink)" />
      <circle cx="33" cy="47" r="7" fill="#fff" strokeWidth="3" />
      <circle cx="55" cy="47" r="7" fill="#fff" strokeWidth="3" />
      <g className="a-look" strokeWidth="6">
        <path d="M31 47v.1M53 47v.1" />
      </g>
      <path d="M30 73Q42 80 54 70" />
      <path className="a-nose" d="M46 55H60a4.500 4.500 0 0 1 0 9H46" fill="var(--coral)" strokeWidth="3" />
    </Art>
  );
}

/** Contact: a letter popping out of its envelope. */
export function Envelope() {
  return (
    <Art>
      <path d="M8 46 50 16 92 46V90H8Z" fill="var(--blue)" />
      <g className="a-letter">
        <path d="M20 40H80V86H20Z" fill="#fff" />
        <path d="M30 51H62M30 61H70" strokeWidth="3" />
      </g>
      <path d="M8 46 50 72 92 46V90H8Z" fill="var(--lilac)" />
    </Art>
  );
}
