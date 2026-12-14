"use client";

import { useEffect, useState } from "react";

// 9:00 PM PKT (UTC+5)
const OPENS = new Date("2027-01-15T21:00:00+05:00").getTime();
const CLOSES = new Date("2027-01-22T21:00:00+05:00").getTime();

function split(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    ["days", Math.floor(s / 86400)],
    ["hours", Math.floor((s % 86400) / 3600)],
    ["min", Math.floor((s % 3600) / 60)],
    ["sec", s % 60],
  ];
}

export default function Countdown() {
  // null on first render so server and client markup match
  const [now, setNow] = useState(null);

  useEffect(() => {
    const start = setTimeout(() => setNow(Date.now()), 0);
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, []);

  const closed = now !== null && now >= CLOSES;
  const live = now !== null && now >= OPENS && now < CLOSES;
  const target = live ? CLOSES : OPENS;
  const label = closed
    ? "Submissions are closed"
    : live
      ? "Submissions are open. Closing in"
      : "Submissions open in";

  return (
    <div>
      <p className="flex items-center gap-2 text-sm font-medium text-slate-300">
        {live ? (
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
        ) : null}
        {label}
      </p>

      {closed ? null : (
        <div
          className="mt-3 grid grid-cols-4 gap-2"
          role="timer"
          aria-label={label}
        >
          {(now === null
            ? [["days"], ["hours"], ["min"], ["sec"]]
            : split(target - now)
          ).map(([unit, value]) => (
            <div
              key={unit}
              className="rounded-lg bg-slate-900/70 px-2 py-3 text-center ring-1 ring-slate-700/60"
            >
              <p className="font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                {value === undefined ? "--" : String(value).padStart(2, "0")}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{unit}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
