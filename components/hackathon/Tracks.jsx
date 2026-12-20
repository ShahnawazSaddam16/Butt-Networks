import { sora } from "@/lib/fonts";
import { tracks } from "@/Data/content";
import { Heading } from "./Heading";
import { Section } from "./Section";

export function Tracks() {
  return (
    <Section id="tracks" headingId="tracks-h">
      <Heading
        id="tracks-h"
        title="Tracks & categories"
        text="Pick any track that fits your idea—from autonomous agents to beginner-friendly everyday AI apps."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tracks.map((t) => (
          <div
            key={t.title}
            className="rounded-2xl border border-slate-800 bg-slate-800/30 p-5"
          >
            <h3 className={`${sora.className} text-base font-bold text-white`}>
              {t.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {t.detail}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-cyan-300/90">
              <span className="font-semibold">Example:</span> {t.example}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
