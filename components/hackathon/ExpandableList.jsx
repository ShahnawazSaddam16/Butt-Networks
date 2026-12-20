"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { focus } from "@/lib/ui";

export default function ExpandableList({
  children,
  label,
  total,
  mobileHidden,
  desktopHidden,
  className,
}) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <div data-open={open} className="group">
      <ul id={listId} className={className}>
        {children}
      </ul>

      {mobileHidden > 0 ? (
        <div
          className={`mt-6 flex justify-center ${desktopHidden > 0 ? "" : "md:hidden"}`}
        >
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={listId}
            className={`${focus} inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-700 px-6 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-600/60 hover:text-cyan-400`}
          >
            {open ? `Show fewer ${label}` : `Show all ${total} ${label}`}
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      ) : null}
    </div>
  );
}
