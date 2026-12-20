import { sora } from "@/lib/fonts";
import { organizers } from "@/Data/people";
import { Avatar } from "./Avatar";
import { Heading } from "./Heading";
import { ProfileLink } from "./ProfileLink";
import { RoleBadges } from "./RoleBadges";
import { Section } from "./Section";

export function Team() {
  return (
    <Section id="team" headingId="team-h">
      <Heading id="team-h" title="Organizing team" />
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {organizers.map((p) => (
          <li
            key={p.id}
            className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-800/30 p-5"
          >
            <Avatar person={p} size="md" />
            <div className="min-w-0">
              <h3 className={`${sora.className} font-bold leading-snug`}>{p.name}</h3>
              <RoleBadges roles={p.roles} />
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.bio}</p>
              <ProfileLink href={p.href} name={p.name} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
