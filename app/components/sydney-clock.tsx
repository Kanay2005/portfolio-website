"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-AU", { hour: "numeric", minute: "2-digit", timeZone: "Australia/Sydney" });

const subscribe = (tick: () => void) => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
};

/** The time in Sydney. Empty in the static HTML, since that is built once. */
export default function SydneyClock() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "",
  );
  if (!time) return null;
  return <span className="tabular-nums">{time}</span>;
}
