"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles, X } from "lucide-react";

const AUTO_DISMISS_MS = 7000;

function useAnnouncement(storageKeys, enabled) {
  const [phase, setPhase] = useState("hidden");
  const hideTimer = React.useRef(null);
  const removeTimer = React.useRef(null);

  const clearTimers = () => {
    clearTimeout(hideTimer.current);
    clearTimeout(removeTimer.current);
  };

  const dismiss = () => {
    clearTimers();
    storageKeys.forEach((key) => localStorage.setItem(key, "true"));
    setPhase((current) => (current === "hidden" ? "hidden" : "out"));
    removeTimer.current = setTimeout(() => setPhase("hidden"), 280);
  };

  useEffect(() => {
    if (!enabled) return undefined;
    if (storageKeys.some((key) => localStorage.getItem(key) === "true")) return undefined;

    const startTimer = setTimeout(() => setPhase("in"), 0);
    hideTimer.current = setTimeout(() => {
      storageKeys.forEach((key) => localStorage.setItem(key, "true"));
      setPhase("out");
    }, AUTO_DISMISS_MS);
    removeTimer.current = setTimeout(() => setPhase("hidden"), AUTO_DISMISS_MS + 320);

    return () => {
      clearTimeout(startTimer);
      clearTimers();
    };
  }, [storageKeys, enabled]);

  return { phase, dismiss };
}

function AnnouncementPill({ phase, onDismiss, label, accent, children }) {
  if (phase === "hidden") return null;

  return (
    <div
      className={`pointer-events-auto flex items-center gap-2 rounded-full border bg-slate-950/90 px-2.5 py-1.5 shadow-lg shadow-black/30 backdrop-blur-md ${
        phase === "out" ? "animate-pill-out" : "animate-pill-in"
      } ${accent}`}
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
      <p className="min-w-0 flex-1 truncate text-xs text-slate-200 sm:text-sm">{children}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={label}
        className="shrink-0 rounded-full p-1 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const hackathonKeys = React.useMemo(
    () => ["innovation-ai-header-dismissed", "innovation-ai-banner-dismissed"],
    []
  );
  const reeloKeys = React.useMemo(() => ["reelo-header-dismissed"], []);
  const hackathon = useAnnouncement(hackathonKeys, pathname !== "/hackathon");
  const reelo = useAnnouncement(reeloKeys, true);
  const showHackathon = pathname !== "/hackathon";

  if ((!showHackathon || hackathon.phase === "hidden") && reelo.phase === "hidden") {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-4 left-3 z-40 w-[min(100%-5.75rem,28rem)] sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2">
      <div className="flex flex-col gap-2">
        {showHackathon ? (
          <AnnouncementPill
            phase={hackathon.phase}
            onDismiss={hackathon.dismiss}
            label="Dismiss hackathon announcement"
            accent="border-cyan-500/35"
          >
            <Link href="/hackathon" className="font-medium text-white hover:text-cyan-300">
              Innovation AI
            </Link>
            <span className="text-slate-400"> · Jan 15–22 · </span>
            <a
              href="https://innovation-ai.devpost.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-400 hover:text-cyan-300"
            >
              Register
              <ArrowRight className="ml-0.5 inline h-3 w-3" />
            </a>
          </AnnouncementPill>
        ) : null}

        <AnnouncementPill
          phase={reelo.phase}
          onDismiss={reelo.dismiss}
          label="Dismiss announcement"
          accent="border-purple-500/35"
        >
          <span className="text-slate-300">Reelo is live — </span>
          <a
            href="https://7dish70hhldpcvsw.public.blob.vercel-storage.com/reelo.apk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-purple-300 hover:text-purple-200"
          >
            Download
            <ArrowRight className="ml-0.5 inline h-3 w-3" />
          </a>
        </AnnouncementPill>
      </div>
    </div>
  );
}
