"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles, X } from "lucide-react";

const ROTATE_MS = 7000;
const EXIT_MS = 280;
const AUTH_ROUTES = ["/auth", "/login", "/signup", "/register", "/sign-in", "/sign-up", "/forgot-password", "/reset-password"];
const STORAGE_KEYS = {
  reelo: "reelo-header-closed",
  hackathon: "innovation-ai-header-closed",
};

function AnnouncementPill({ phase, onDismiss, label, accent, children }) {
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
  const [dismissed, setDismissed] = useState(null);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState("in");

  const isAuthPage = AUTH_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));

  const visible =
    dismissed === null || isAuthPage
      ? []
      : ["reelo", "hackathon"].filter(
          (id) => !dismissed.includes(id) && !(id === "hackathon" && pathname === "/hackathon")
        );
  const count = visible.length;
  const current = count ? visible[index % count] : null;

  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setDismissed(Object.keys(STORAGE_KEYS).filter((id) => localStorage.getItem(STORAGE_KEYS[id]) === "true"));
    }, 0);
    return () => clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    if (count < 2) return undefined;
    let swapTimer;
    const interval = setInterval(() => {
      setPhase("out");
      swapTimer = setTimeout(() => {
        setIndex((value) => value + 1);
        setPhase("in");
      }, EXIT_MS);
    }, ROTATE_MS);

    return () => {
      clearInterval(interval);
      clearTimeout(swapTimer);
      setPhase("in");
    };
  }, [count]);

  const dismiss = (id) => {
    localStorage.setItem(STORAGE_KEYS[id], "true");
    setPhase("out");
    setTimeout(() => {
      setDismissed((list) => [...list, id]);
      setIndex(0);
      setPhase("in");
    }, EXIT_MS);
  };

  if (!current) return null;

  return (
    <div className="pointer-events-none fixed left-1/2 top-24 z-[60] w-[min(100%-1.5rem,28rem)] -translate-x-1/2">
      {current === "hackathon" ? (
        <AnnouncementPill
          key="hackathon"
          phase={phase}
          onDismiss={() => dismiss("hackathon")}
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
      ) : (
        <AnnouncementPill
          key="reelo"
          phase={phase}
          onDismiss={() => dismiss("reelo")}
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
      )}
    </div>
  );
}