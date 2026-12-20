import { Check } from "lucide-react";
import { sora } from "@/lib/fonts";
import { requirements, rules } from "@/Data/content";
import { Heading } from "./Heading";
import { Section } from "./Section";

export function Requirements() {
  return (
    <Section id="requirements" headingId="req-h">
      <Heading id="req-h" title="What to submit" text="Every entry needs all eight items." />

      <p className="mt-6 inline-flex flex-wrap items-center gap-x-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm text-cyan-100">
        <span className="font-semibold">Deadline:</span>
        Jan 22, 2027 at 9:00 PM PKT (UTC+5)
      </p>

      <ul className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2">
        {requirements.map((r) => (
          <li key={r.title} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-600/20 text-cyan-400"
            >
              <Check size={13} strokeWidth={3} />
            </span>
            <div>
              <h3 className="font-semibold text-white">{r.title}</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-slate-400">{r.detail}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 rounded-2xl border border-slate-700/70 bg-slate-800/40 p-5 sm:p-6">
        <h3 className={`${sora.className} text-lg font-bold`}>Core rules</h3>
        <ul className="mt-3 grid gap-2 text-slate-300 sm:grid-cols-2 sm:gap-x-8">
          {rules.map((rule) => (
            <li key={rule} className="flex gap-2.5 text-sm leading-relaxed">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
              />
              {rule}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
