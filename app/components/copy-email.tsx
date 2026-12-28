"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type State = "idle" | "copied" | "failed";

const labels: Record<State, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Couldn't copy",
};
const announcements: Record<State, string> = {
  idle: "",
  copied: "Email address copied",
  failed: "Couldn't copy the email address",
};

/** Copies the email address and confirms it in place for a moment. */
export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      // Clipboard can be blocked; the address is still on screen to select.
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={
          state === "failed"
            ? "Couldn't copy email address"
            : "Copy email address"
        }
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-ink/40 bg-sheet px-4 py-2 text-sm font-semibold text-muted transition hover:border-ink hover:text-ink active:scale-95"
      >
        {state === "copied" ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        <span aria-hidden="true">{labels[state]}</span>
      </button>
      <span className="sr-only" role="status">
        {announcements[state]}
      </span>
    </>
  );
}
