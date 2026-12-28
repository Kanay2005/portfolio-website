import type { ReactNode } from "react";

/**
 * Small technical drawings for the paper labels in the loader, all made
 * for this site.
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
        <path d="M4 50q11-34 22 0t22 0t22 0t22 0t22 0t22 0t22 0" strokeWidth="3" />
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
        <path d="M20 66 52 28 30 10" />
      </g>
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
        <path d="M32 44H70" />
      </g>
    </Art>
  );
}

/** Contact: a postmark. */
export function Postmark() {
  return (
    <Art>
      <circle cx="50" cy="50" r="40" />
      <circle cx="50" cy="50" r="33" strokeWidth="4" strokeDasharray="2 4.912" strokeLinecap="butt" />
      <circle cx="50" cy="50" r="25" />
      <path d="M34 41H66V60H34ZM34 41 50 53 66 41" />
    </Art>
  );
}
