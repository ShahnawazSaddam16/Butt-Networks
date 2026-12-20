import { sora } from "@/lib/fonts";
import { judges } from "@/Data/people";
import { Avatar } from "./Avatar";
import { Heading } from "./Heading";
import { ProfileLink } from "./ProfileLink";
import { RoleBadges } from "./RoleBadges";
import { Section } from "./Section";
import ExpandableList from "./ExpandableList";

// How many judges are visible while collapsed.
// Pinned judges sort first, so keep pinned count <= MOBILE_LIMIT.
const MOBILE_LIMIT = 4;
const DESKTOP_LIMIT = 6; // 3 columns x 2 rows

function visibility(i) {
  if (i < MOBILE_LIMIT) return "";
  if (i < DESKTOP_LIMIT) return "hidden md:block group-data-[open=true]:block";
  return "hidden group-data-[open=true]:block";
}

function JudgeCard({ person }) {
  return (
    <article className="flex h-full gap-4 rounded-2xl border border-slate-800 bg-slate-800/30 p-5">
      <Avatar person={person} size="lg" />
      <div className="min-w-0">
        <h3 className={`${sora.className} font-bold leading-snug`}>{person.name}</h3>
        <RoleBadges roles={person.roles} />
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-400 sm:line-clamp-none">
          {person.bio}
        </p>
        <ProfileLink href={person.href} name={person.name} />
      </div>
    </article>
  );
}

export function Judges() {
  const total = judges.length;

  return (
    <Section id="judges" headingId="judges-h">
      <Heading
        id="judges-h"
        title="Meet the judges"
        text="The people reviewing every submission."
      />
      <div className="mt-8">
        <ExpandableList
          label="judges"
          total={total}
          mobileHidden={Math.max(0, total - MOBILE_LIMIT)}
          desktopHidden={Math.max(0, total - DESKTOP_LIMIT)}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {judges.map((j, i) => (
            <li key={j.id} className={visibility(i)}>
              <JudgeCard person={j} />
            </li>
          ))}
        </ExpandableList>
      </div>
    </Section>
  );
}
