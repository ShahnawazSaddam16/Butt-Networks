import { inter } from "@/lib/fonts";
import { metadata as pageMetadata, jsonLd } from "@/Data/seo";
import { JsonLd } from "@/components/hackathon/JsonLd";
import { Hero } from "@/components/hackathon/Hero";
import { Tracks } from "@/components/hackathon/Tracks";
import { Schedule } from "@/components/hackathon/Schedule";
import { Prizes } from "@/components/hackathon/Prizes";
import { Requirements } from "@/components/hackathon/Requirements";
import { Judging } from "@/components/hackathon/Judging";
import { Judges } from "@/components/hackathon/Judges";
import { Team } from "@/components/hackathon/Team";
import { JoinCta } from "@/components/hackathon/JoinCta";

export const metadata = pageMetadata;


export default function HackathonPage() {
  return (
    <div className={`${inter.className} overflow-x-hidden bg-slate-900 text-white`}>
      <JsonLd data={jsonLd} />
      <Hero />
      <Tracks />
      <Schedule />
      <Prizes />
      <Requirements />
      <Judging />
      <Judges />
      <Team />
      <JoinCta />
    </div>
  );
}