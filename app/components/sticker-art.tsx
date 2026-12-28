import type { ReactNode } from "react";

/**
 * Small technical drawings for the paper labels, one per piece of work, all
 * made for this site. The `a-*` classes animate in globals.css.
 */

function Art({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** ResMed: a breathing trace on graph paper. */
export function Breath() {
  return (
    <Art>
      <clipPath id="breath-screen">
        <rect x="8" y="20" width="84" height="60" />
      </clipPath>
      <path d="M8 35H92M8 50H92M8 65H92M29 20V80M50 20V80M71 20V80" strokeWidth="0.6" opacity="0.45" />
      <rect x="8" y="20" width="84" height="60" />
      <g clipPath="url(#breath-screen)">
        <path className="a-breath" d="M4 50q11-34 22 0t22 0t22 0t22 0t22 0t22 0t22 0" strokeWidth="3" />
      </g>
    </Art>
  );
}

/** Ray tracer: rays leaving the camera, bouncing off a sphere. */
export function Rays() {
  return (
    <Art>
      <circle cx="68" cy="40" r="20" />
      <path d="M48 40a20 7 0 0 0 40 0" strokeWidth="1" />
      <path d="M8 84H92" />
      <path d="M8 58V74L20 66Z" fill="var(--ink)" />
      <g strokeDasharray="3 4">
        <path className="a-frame" d="M20 66 52 28 30 10" />
        <path className="a-frame" d="M20 66 49 46 26 30" />
        <path className="a-frame" d="M20 66 56 56 44 84 62 96" />
        <path className="a-frame" d="M20 66 60 84 88 62" />
      </g>
    </Art>
  );
}

/** Tetris bot: a T piece turning on its grid. */
export function Blocks() {
  return (
    <Art>
      <path d="M12 12H88V88H12ZM12 37H88M12 62H88M37 12V88M62 12V88" strokeWidth="0.6" opacity="0.45" />
      <g className="a-turn">
        <path d="M12 37h25v25H12ZM37 37h25v25H37ZM62 37h25v25H62ZM37 62h25v25H37Z" fill="var(--ink)" stroke="var(--sheet)" />
      </g>
    </Art>
  );
}

/** LedgerMind: a receipt feeding out of a slot. */
export function Receipt() {
  return (
    <Art>
      <clipPath id="receipt-slot">
        <rect x="0" y="21" width="100" height="79" />
      </clipPath>
      <g clipPath="url(#receipt-slot)">
        <g className="a-print">
          <path d="M26 8V92l6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4V8" />
          <path d="M36 36H64M36 46H56M36 56H64M36 66H50" strokeWidth="1.4" />
          <path d="M52 77H64" strokeWidth="4" />
        </g>
      </g>
      <path d="M12 20H88" strokeWidth="5" />
    </Art>
  );
}

/** Calorie tracker: a dial counting up. */
export function Dial() {
  return (
    <Art>
      <circle cx="50" cy="50" r="38" strokeWidth="0.8" />
      <circle cx="50" cy="50" r="30" strokeWidth="9" strokeDasharray="1.500 6.354" strokeLinecap="butt" opacity="0.35" />
      <circle
        className="a-dial"
        cx="50"
        cy="50"
        r="30"
        pathLength="24"
        strokeWidth="9"
        strokeDasharray="16 24"
        strokeLinecap="butt"
        transform="rotate(-90 50 50)"
      />
      <circle cx="50" cy="50" r="3" fill="var(--ink)" />
    </Art>
  );
}

/** The satire paper: a page of text being marked up. */
export function Page() {
  return (
    <Art>
      <path d="M22 8H66L80 22V92H22ZM66 8V22H80" />
      <path d="M32 34H70M32 44H70M32 54H62M32 64H70M32 74H54" strokeWidth="1.4" />
      <g stroke="var(--marigold)" strokeWidth="7" opacity="0.8" strokeLinecap="butt">
        <path className="a-frame" d="M32 44H70" />
        <path className="a-frame" d="M32 54H62" />
        <path className="a-frame" d="M32 64H70" />
        <path className="a-frame" d="M32 34H70" />
      </g>
    </Art>
  );
}

/** Tutoring: a tangent sliding along a parabola. */
export function Tangent() {
  return (
    <Art>
      <path d="M12 82H90M50 90V10" strokeWidth="0.8" />
      <path d="M20 12Q50 152 80 12" />
      <g strokeWidth="1.600">
        <path className="a-frame" d="M58 88 88 14" />
        <path className="a-frame" d="M44 88 84 52" />
        <path className="a-frame" d="M20 82H80" />
        <path className="a-frame" d="M16 52 56 88" />
      </g>
    </Art>
  );
}

/** UNSW: a rosette seal, turning. */
export function Seal() {
  return (
    <Art>
      <g className="a-spin">
        <circle cx="50" cy="50" r="38" strokeWidth="6" strokeDasharray="3 4.959" strokeLinecap="butt" />
      </g>
      <circle cx="50" cy="50" r="30" />
      <path d="M50 34 74 45 50 56 26 45ZM36 50V62q14 8 28 0V50M74 45V60" />
    </Art>
  );
}

/** Contact: a postmark. */
export function Postmark() {
  return (
    <Art>
      <g className="a-spin">
        <circle cx="50" cy="50" r="40" />
        <circle cx="50" cy="50" r="33" strokeWidth="4" strokeDasharray="2 4.912" strokeLinecap="butt" />
      </g>
      <circle cx="50" cy="50" r="25" />
      <path d="M34 41H66V60H34ZM34 41 50 53 66 41" />
    </Art>
  );
}
