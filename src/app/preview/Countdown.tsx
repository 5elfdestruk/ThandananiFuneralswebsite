"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Countdown({ target }: { target: string }) {
  // null until the page is running in the browser, so the server never renders a stale time
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setParts(partsUntil(t));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const done = parts !== null && parts.days + parts.hours + parts.minutes + parts.seconds === 0;
  if (done) {
    return <p className="mt-12 text-2xl font-semibold text-gradient-warm font-display">We’re live! Welcome.</p>;
  }

  const units: [keyof Parts, string][] = [
    ["days", "Days"],
    ["hours", "Hours"],
    ["minutes", "Minutes"],
    ["seconds", "Seconds"],
  ];

  return (
    <div className="mt-12 grid w-full max-w-2xl grid-cols-4 gap-3 sm:gap-5" role="timer" aria-live="off">
      {units.map(([key, label], i) => (
        <div key={key} className="relative overflow-hidden rounded-2xl bg-white px-2 py-5 shadow-sm ring-1 ring-black/5 sm:py-7">
          <div className={`absolute inset-x-0 top-0 h-1 ${i % 2 ? "bg-gradient-warm" : "bg-gradient-cool"}`} />
          <div className="font-display text-3xl font-bold tabular-nums sm:text-5xl">
            {parts ? String(parts[key]).padStart(2, "0") : "--"}
          </div>
          <div className="mt-1 text-xs font-semibold tracking-widest text-muted uppercase sm:text-sm">{label}</div>
        </div>
      ))}
    </div>
  );
}
