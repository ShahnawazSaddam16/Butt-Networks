import { sora } from "@/lib/fonts";
import { milestones } from "@/Data/content";
import { Heading } from "./Heading";
import { Section } from "./Section";

export function Schedule() {
  return (
    <Section id="schedule" headingId="schedule-h">
      <Heading
        id="schedule-h"
        title="Schedule"
        text="All times are 9:00 PM PKT (UTC+5)."
      />
      <ol className="mt-10 grid gap-0 md:grid-cols-4">
        {milestones.map((m, i) => (
          <li
            key={m.label}
            className="relative flex gap-4 pb-8 last:pb-0 md:block md:pb-0 md:pr-6"
          >
            {i < milestones.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute left-[7px] top-5 h-full w-px bg-slate-700 md:left-5 md:top-[7px] md:h-px md:w-full"
              />
            ) : null}
            <span
              aria-hidden="true"
              className={`relative z-10 mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 md:mt-0 ${
                m.key
                  ? "border-cyan-400 bg-cyan-400"
                  : "border-slate-600 bg-slate-900"
              }`}
            />
            <div className="md:mt-4">
              <p
                className={`${sora.className} text-lg font-bold ${m.key ? "text-cyan-300" : "text-white"}`}
              >
                {m.date}
              </p>
              <p className="mt-0.5 text-sm font-medium text-slate-200">{m.label}</p>
              <p className="mt-0.5 text-sm text-slate-400">{m.time}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
