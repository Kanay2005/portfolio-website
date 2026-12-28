/** Small printed details drawn for this site: registration marks, a paperclip and a round stamp. */

export function RegMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 text-ink/40 ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Paperclip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 80" className={`h-20 w-8 ${className}`} aria-hidden="true">
      <path
        d="M20 22 V62 a8 8 0 0 1 -16 0 V14 a6 6 0 0 1 12 0 V58 a3 3 0 0 1 -6 0 V24"
        fill="none"
        stroke="#7d8591"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A round rubber stamp with its text running around the edge. */
export function RoundStamp({ text, className = "" }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={`h-28 w-28 text-red ${className}`} aria-hidden="true">
      <defs>
        <path id="stamp-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fill="currentColor" fontSize="10.5" letterSpacing="2.2" fontFamily="var(--font-geist-mono), monospace">
        <textPath href="#stamp-ring">{text}</textPath>
      </text>
      <path d="M48 60 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
