import { sora } from "@/lib/fonts";
import { criteria } from "@/Data/content";
import { Heading } from "./Heading";
import { Section } from "./Section";

export function Judging() {
  return (
    <Section id="judging" headingId="judging-h">
      <Heading id="judging-h" title="How projects are judged" />
      <dl className="mt-8 divide-y divide-slate-800 border-y border-slate-800">
        {criteria.map((c) => (
          <div
            key={c.title}
            className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6"
          >
            <dt className={`${sora.className} font-semibold text-white`}>{c.title}</dt>
            <dd className="text-slate-400">{c.detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
