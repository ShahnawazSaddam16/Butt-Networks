import { Award } from "lucide-react";
import { sora } from "@/lib/fonts";
import { overallWinners, specialAwards } from "@/Data/content";
import { Heading } from "./Heading";
import { Section } from "./Section";

export function Prizes() {
  const [first, ...others] = overallWinners;
  return (
    <Section id="prizes" headingId="prizes-h">
      <Heading
        id="prizes-h"
        title="Prizes"
        text="All 6 winners receive an official digital certificate from Butt Networks. Everyone who submits a complete project gets a Certificate of Participation."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-5">
        <div className="rounded-2xl border border-cyan-500/40 bg-cyan-500/10 p-6 md:col-span-3 md:p-8">
          <Award className="text-cyan-400" size={28} aria-hidden="true" />
          <p
            className={`${sora.className} mt-6 text-5xl font-extrabold text-white sm:text-6xl`}
          >
            {first.place}
          </p>
          <h3 className={`${sora.className} mt-3 text-xl font-bold text-cyan-200`}>
            {first.title}
          </h3>
          <p className="mt-1 text-slate-300">{first.detail}</p>
        </div>
        <div className="grid gap-4 md:col-span-2">
          {others.map((p) => (
            <div
              key={p.place}
              className="rounded-2xl border border-slate-700/70 bg-slate-800/40 p-5"
            >
              <p className={`${sora.className} text-3xl font-extrabold text-white`}>
                {p.place}
              </p>
              <h3 className={`${sora.className} mt-1 text-base font-bold text-slate-100`}>
                {p.title}
              </h3>
              <p className="mt-0.5 text-sm text-slate-400">{p.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <h3 className={`${sora.className} mt-12 text-lg font-bold`}>
        Special category awards
      </h3>
      <ul className="mt-3 divide-y divide-slate-800 border-y border-slate-800">
        {specialAwards.map((a) => (
          <li
            key={a.title}
            className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6"
          >
            <p className={`${sora.className} font-semibold text-white`}>{a.title}</p>
            <p className="text-slate-400">{a.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
