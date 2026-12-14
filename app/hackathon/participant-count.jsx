import { Suspense } from "react";
import { ExternalLink } from "lucide-react";

const HACKATHON_URL = "https://innovation-ai.devpost.com/";
const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

async function getParticipantCount() {
  try {
    const res = await fetch(HACKATHON_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) return null;

    const html = await res.text();
    const pageText = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");

    const match = pageText.match(/([\d,]+)\s+participants?/i);
    if (!match) return null;

    const count = Number(match[1].replace(/,/g, ""));
    return Number.isFinite(count) ? count : null;
  } catch {
    return null;
  }
}

async function ParticipantCountRow() {
  const count = await getParticipantCount();

  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 sm:grid-cols-[7.5rem_1fr]">
      <dt className="text-sm text-slate-400">Participants</dt>
      <dd>
        {count !== null ? (
          <>
            <p className="text-sm font-semibold text-white">
              {count.toLocaleString()} registered
            </p>
            <a
              href={HACKATHON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${focus} group mt-1 inline-flex items-center gap-1.5 rounded text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300`}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="underline-offset-4 group-hover:underline">
                Live from Devpost
              </span>
              <ExternalLink
                size={12}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </>
        ) : (
          <a
            href={HACKATHON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${focus} inline-flex items-center gap-1.5 rounded text-sm font-semibold text-white underline-offset-4 hover:text-cyan-400 hover:underline`}
          >
            Open on Devpost
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}
      </dd>
    </div>
  );
}

function ParticipantCountSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading participant count"
      className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 sm:grid-cols-[7.5rem_1fr]"
    >
      <dt className="text-sm text-slate-400">Participants</dt>
      <dd className="space-y-2">
        <div className="h-4 w-28 animate-pulse rounded bg-slate-700/70" />
        <div className="h-3.5 w-32 animate-pulse rounded bg-slate-700/40" />
      </dd>
    </div>
  );
}

export default function ParticipantCount() {
  return (
    <Suspense fallback={<ParticipantCountSkeleton />}>
      <ParticipantCountRow />
    </Suspense>
  );
}