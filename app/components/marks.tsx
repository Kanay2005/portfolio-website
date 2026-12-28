/** Small printed details drawn for this site: a paperclip and a postage stamp. */

export function Paperclip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 80" className={`h-20 w-8 ${className}`} aria-hidden="true">
      <path
        d="M20 22 V62 a8 8 0 0 1 -16 0 V14 a6 6 0 0 1 12 0 V58 a3 3 0 0 1 -6 0 V24"
        fill="none"
        stroke="#6b7280"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Postage stamp with a tiny sphere on it, after the ray tracer. */
export function Postage({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`relative block drop-shadow-[0_1px_2px_rgb(0_0_0/0.35)] ${className}`}>
      <span className="postage grid h-24 w-20 place-items-center sm:h-32 sm:w-24">
        <span className="h-11 w-11 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,var(--marigold)_35%,var(--red)_75%,#5a1d12)] sm:h-14 sm:w-14" />
      </span>
      {/* Cancels the stamp when the postcard is hovered. */}
      <svg viewBox="0 0 120 60" className="postmark" fill="none" stroke="var(--ink)" strokeWidth="2.5">
        <circle cx="30" cy="30" r="26" />
        <circle cx="30" cy="30" r="17" />
        <path d="M58 14q8-6 16 0t16 0 16 0M60 25q8-6 16 0t16 0 16 0M60 36q8-6 16 0t16 0 16 0M58 47q8-6 16 0t16 0 16 0" />
      </svg>
    </span>
  );
}
