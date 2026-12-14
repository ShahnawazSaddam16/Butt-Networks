import Link from "next/link";
import { Sora, Inter } from "next/font/google";
import { Award, Check, ExternalLink, Globe, Mail, Phone } from "lucide-react";
import Countdown from "./countdown.jsx";
import ParticipantCount from "./participant-count.jsx";
const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Innovation AI Hackathon",
  description:
    "Innovation AI is a public online hackathon hosted by Butt Networks, January 15–22, 2027. Build and ship an AI-powered product. Open to ages 13+, solo or teams.",
  keywords: [
    "AI hackathon",
    "online hackathon",
    "Innovation AI",
    "Butt Networks hackathon",
    "AI competition",
    "student hackathon",
    "global hackathon",
  ],
  alternates: { canonical: "/hackathon" },
  openGraph: {
    title: "Innovation AI Hackathon | Butt Networks",
    description:
      "A public, online hackathon hosted by Butt Networks. Innovate, build, and ship an AI-powered product, January 15–22, 2027.",
    url: "/hackathon",
    siteName: "Butt Networks",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/favicon.png",
        width: 1200,
        height: 630,
        alt: "Innovation AI Hackathon by Butt Networks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovation AI Hackathon | Butt Networks",
    description:
      "Build and ship an AI-powered product at Innovation AI, January 15–22, 2027.",
    images: ["/favicon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const DEVPOST = "https://innovation-ai.devpost.com/";
const PAGE_URL = "https://buttnetworks.com/hackathon";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://buttnetworks.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Innovation AI Hackathon",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Event",
      "@id": `${PAGE_URL}/#event`,
      name: "Innovation AI Hackathon",
      description:
        "A public, online AI hackathon hosted by Butt Networks for participants ages 13 and older.",
      startDate: "2027-01-15T21:00:00+05:00",
      endDate: "2027-01-22T21:00:00+05:00",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      location: {
        "@type": "VirtualLocation",
        url: PAGE_URL,
      },
      image: ["https://buttnetworks.com/favicon.png"],
      organizer: {
        "@type": "Organization",
        "@id": "https://buttnetworks.com/#organization",
        name: "Butt Networks",
        url: "https://buttnetworks.com",
      },
      isAccessibleForFree: true,
      inLanguage: "en",
      url: DEVPOST,
      offers: {
        "@type": "Offer",
        url: DEVPOST,
        availability: "https://schema.org/InStock",
        price: "0",
        priceCurrency: "USD",
        validFrom: "2027-01-15T21:00:00+05:00",
      },
      audience: {
        "@type": "PeopleAudience",
        requiredMinAge: "13",
      },
    },
  ],
};

const facts = [
  { label: "Dates", value: "Jan 15 – Jan 22, 2027", note: "PKT (UTC+5)" },
  {
    label: "Format",
    value: "Online and public",
    note: "Global, excluding standard exceptions",
  },
  {
    label: "Who can join",
    value: "Ages 13+",
    note: "Solo or team, beginners welcome",
  },
  { label: "Focus", value: "Web, mobile, and AI" },
];

const tracks = [
  {
    title: "AI Agents & Autonomous Systems",
    detail:
      "Build intelligent AI agents that can independently complete tasks, make decisions, and manage multi-step workflows.",
    example: "An AI agent that manages a business's daily operations.",
  },
  {
    title: "AI E-Commerce & Retail Technology",
    detail:
      "Build intelligent shopping platforms that improve product discovery, customer experiences, and online selling.",
    example:
      "An AI shopping assistant that recommends products based on customer requirements.",
  },
  {
    title: "AI ClimateTech & Sustainability",
    detail:
      "Use AI to develop software that tackles environmental challenges and promotes sustainable resource management.",
    example: "An AI-powered waste management and recycling platform.",
  },
  {
    title: "Developer Tools & Everyday Automation",
    detail:
      "Build simple AI tools, coding helpers, or automations that save time on everyday work or study tasks.",
    example: "An AI note summarizer, resume helper, or code explainer.",
  },
  {
    title: "Health, Education & Learning",
    detail:
      "Create helpful AI apps that make learning easier, support students, or help people track basic health and wellness.",
    example: "An AI study quiz generator or a simple wellness tracker.",
  },
  {
    title: "Consumer, Mobile & Creative AI",
    detail:
      "Build fun, easy-to-use web or mobile apps using AI for writing, design, travel, or daily life.",
    example: "A trip planner, recipe generator, or voice-to-notes app.",
  },
];

const milestones = [
  { label: "Submissions open", date: "Jan 15", time: "9:00 PM" },
  { label: "Submissions close", date: "Jan 22", time: "9:00 PM", key: true },
  { label: "Judging", date: "Jan 23 – Feb 1", time: "9:00 PM to 9:00 PM" },
  { label: "Winners announced", date: "Feb 2", time: "9:00 PM" },
];

const overallWinners = [
  {
    place: "1st",
    title: "Certificate of Excellence",
    detail: "Best overall project",
  },
  { place: "2nd", title: "Certificate of Achievement", detail: "Runner-up" },
  { place: "3rd", title: "Certificate of Merit", detail: "Second runner-up" },
];

const specialAwards = [
  {
    title: "Best Use of AI",
    detail: "Smartest, most effective, and most reliable integration of AI",
  },
  {
    title: "Most Creative Idea",
    detail: "Most original and imaginative concept",
  },
  {
    title: "Best Real-World Impact",
    detail: "Most meaningful solution to a real-world problem",
  },
];

const requirements = [
  {
    title: "Project name and tagline",
    detail: "Short name and one-line summary.",
  },
  {
    title: "Project description",
    detail:
      "Problem solved, target audience, how it works, and how it was built.",
  },
  {
    title: "Working project",
    detail:
      "Live demo link (web or app) or a downloadable build judges can test.",
  },
  {
    title: "Demo video, 3 min max",
    detail:
      "Public YouTube or Vimeo video showing the problem, live product, and build.",
  },
  {
    title: "Public code repository",
    detail:
      "GitHub (or similar) repo with a README explaining how to run it locally.",
  },
  {
    title: "How you used AI",
    detail:
      "AI models, APIs, or tools used and the role AI plays (also evaluated for Best Use of AI).",
  },
  {
    title: "Tech stack",
    detail: "Languages, frameworks, databases, and cloud/API services used.",
  },
  {
    title: "Screenshots",
    detail:
      "At least 2 clear screenshots or UI captures of the working project.",
  },
];

const rules = [
  "AI must be a core feature, not an add-on.",
  "Work must be original and built during the hackathon period.",
  "Open-source tools and models are allowed with credit.",
  "Projects must follow responsible AI practices.",
];

const criteria = [
  {
    title: "Innovation & creativity",
    detail:
      "Originality, fresh approach, and clear differentiation from existing tools.",
  },
  {
    title: "Use of AI",
    detail:
      "How central and effective AI is. Surface-level AI add-ons score lower.",
  },
  {
    title: "Technical execution",
    detail: "Working prototype, clean code, sensible stack, and reliability.",
  },
  {
    title: "Real-world impact",
    detail:
      "Clear target user, practical utility, and potential beyond the event.",
  },
  {
    title: "Presentation & documentation",
    detail:
      "Clarity of demo video, Devpost description, README, and screenshots.",
  },
];

const team = [
  {
    name: "Shahnawaz Saddam Butt",
    roles: ["President", "Judge"],
    bio: "Founder & CEO of Butt Networks; Full-Stack Developer (Next.js, React, Node.js, React Native, Groq AI). 37th of 775 at Hack for Humanity 2026; Finalist at USAII Global AI Hackathon 2026 and a freelancer as well.",
    href: "https://shahnawaz.buttnetworks.com/",
  },
  {
    name: "Wahb Amir",
    roles: ["Vice President"],
    bio: "Full-Stack Engineer & AI Developer (Next.js, TypeScript, Node.js, Python, PyTorch, Rust, PostgreSQL, Docker). 3rd Place at Hack for Humanity 2026; Technical Award at Hackonomics 2026.",
    href: "https://wahb.buttnetworks.com/",
  },
  {
    name: "M. Subhan Khan",
    roles: ["Secretary General", "Judge"],
    bio: "Secretary General on the Innovation AI organizing committee and official Hackathon Judge.",
  },
  {
    name: "Fatima Imran",
    roles: ["Media Director"],
    bio: "Leads media direction, communications, and community outreach for Innovation AI.",
  },
  {
    name: "Shumaim Ahsan",
    roles: ["Media Co-Director"],
    bio: "Leads media direction with director, communications, and community outreach for Innovation AI.",
  },
];

const initials = (name) =>
  name
    .replace("M. ", "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

function Heading({ id, title, text }) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className={`${sora.className} text-2xl font-extrabold tracking-tight text-white sm:text-3xl`}
      >
        {title}
      </h2>
      {text ? (
        <p className="mt-2 text-base leading-relaxed text-slate-400">{text}</p>
      ) : null}
    </div>
  );
}

const section = "border-t border-slate-800 scroll-mt-20";
const wrap = "mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8";
const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

export default function HackathonPage() {
  return (
    <div
      className={`${inter.className} overflow-x-hidden bg-slate-900 text-white`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero: the only page-load animation lives here */}
      <section className="pt-28 pb-14 sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14 lg:px-8">
          <div>
            <p
              className="motion-safe:animate-fade-rise text-sm font-medium text-cyan-400"
              style={{ animationDelay: "40ms" }}
            >
              Online hackathon by Butt Networks
            </p>
            <h1
              className={`${sora.className} motion-safe:animate-fade-rise mt-3 text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl md:text-7xl`}
              style={{ animationDelay: "120ms" }}
            >
              Innovation AI
            </h1>
            <p
              className={`${sora.className} motion-safe:animate-fade-rise mt-3 text-xl font-semibold text-slate-200 sm:text-2xl`}
              style={{ animationDelay: "180ms" }}
            >
              Innovate. Build. Ship with AI.
            </p>
            <p
              className="motion-safe:animate-fade-rise mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
              style={{ animationDelay: "240ms" }}
            >
              Turn an idea into a working AI-powered product in one week—from
              autonomous agents and climate or retail tools to everyday web and
              mobile apps. Any language, framework, or AI model is welcome, solo
              or in a team.
            </p>

            <div
              className="motion-safe:animate-fade-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "320ms" }}
            >
              <a
                href={DEVPOST}
                target="_blank"
                rel="noopener noreferrer"
                className={`${sora.className} ${focus} inline-flex items-center justify-center gap-2 rounded-full bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-500`}
              >
                Register on Devpost
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a
                href="#requirements"
                className={`${focus} inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-cyan-600/60 hover:text-cyan-400`}
              >
                What to submit
              </a>
            </div>

            <nav
              aria-label="On this page"
              className="motion-safe:animate-fade-rise mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400"
              style={{ animationDelay: "380ms" }}
            >
              {[
                ["#tracks", "Tracks"],
                ["#schedule", "Schedule"],
                ["#prizes", "Prizes"],
                ["#requirements", "Requirements"],
                ["#judging", "Judging"],
                ["#team", "Team"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className={`${focus} rounded underline-offset-4 hover:text-cyan-400 hover:underline`}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <aside
            aria-label="At a glance"
            className="motion-safe:animate-fade-rise rounded-2xl border border-slate-700/70 bg-slate-800/50 p-5 sm:p-6"
            style={{ animationDelay: "300ms" }}
          >
            <Countdown />
            <dl className="mt-6 divide-y divide-slate-700/60 border-t border-slate-700/60">
              <ParticipantCount />
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 sm:grid-cols-[7.5rem_1fr]"
                >
                  <dt className="text-sm text-slate-400">{fact.label}</dt>
                  <dd>
                    <p className="text-sm font-semibold text-white">
                      {fact.value}
                    </p>
                    {fact.note ? (
                      <p className="mt-0.5 text-sm text-slate-400">
                        {fact.note}
                      </p>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Tracks */}
      <section id="tracks" aria-labelledby="tracks-h" className={section}>
        <div className={wrap}>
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
                <h3
                  className={`${sora.className} text-base font-bold text-white`}
                >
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
        </div>
      </section>

      {/* Schedule: a real sequence, so it gets a timeline */}
      <section id="schedule" aria-labelledby="schedule-h" className={section}>
        <div className={wrap}>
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
                {/* connector */}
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
                  <p className="mt-0.5 text-sm font-medium text-slate-200">
                    {m.label}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">{m.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prizes: ranked winners get hierarchy, awards are a plain list */}
      <section id="prizes" aria-labelledby="prizes-h" className={section}>
        <div className={wrap}>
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
                {overallWinners[0].place}
              </p>
              <h3
                className={`${sora.className} mt-3 text-xl font-bold text-cyan-200`}
              >
                {overallWinners[0].title}
              </h3>
              <p className="mt-1 text-slate-300">{overallWinners[0].detail}</p>
            </div>
            <div className="grid gap-4 md:col-span-2">
              {overallWinners.slice(1).map((p) => (
                <div
                  key={p.place}
                  className="rounded-2xl border border-slate-700/70 bg-slate-800/40 p-5"
                >
                  <p
                    className={`${sora.className} text-3xl font-extrabold text-white`}
                  >
                    {p.place}
                  </p>
                  <h3
                    className={`${sora.className} mt-1 text-base font-bold text-slate-100`}
                  >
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
                <p className={`${sora.className} font-semibold text-white`}>
                  {a.title}
                </p>
                <p className="text-slate-400">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Requirements: a checklist, not numbered steps */}
      <section id="requirements" aria-labelledby="req-h" className={section}>
        <div className={wrap}>
          <Heading
            id="req-h"
            title="What to submit"
            text="Every entry needs all eight items."
          />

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
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-400">
                    {r.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-slate-700/70 bg-slate-800/40 p-5 sm:p-6">
            <h3 className={`${sora.className} text-lg font-bold`}>
              Core rules
            </h3>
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
        </div>
      </section>

      {/* Judging: term / description pairs */}
      <section id="judging" aria-labelledby="judging-h" className={section}>
        <div className={wrap}>
          <Heading id="judging-h" title="How projects are judged" />
          <dl className="mt-8 divide-y divide-slate-800 border-y border-slate-800">
            {criteria.map((c) => (
              <div
                key={c.title}
                className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6"
              >
                <dt className={`${sora.className} font-semibold text-white`}>
                  {c.title}
                </dt>
                <dd className="text-slate-400">{c.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Team */}
      <section id="team" aria-labelledby="team-h" className={section}>
        <div className={wrap}>
          <Heading id="team-h" title="Organizing team" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {team.map((p) => (
              <li
                key={p.name}
                className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-800/30 p-5"
              >
                <span
                  aria-hidden="true"
                  className={`${sora.className} flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-600/15 text-sm font-bold text-cyan-300 ring-1 ring-cyan-600/30`}
                >
                  {initials(p.name)}
                </span>
                <div className="min-w-0">
                  <h3 className={`${sora.className} font-bold leading-snug`}>
                    {p.name}
                  </h3>
                  <p className="mt-1.5 flex flex-wrap gap-1.5">
                    {p.roles.map((r) => (
                      <span
                        key={r}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          r === "Judge"
                            ? "bg-cyan-500/15 text-cyan-300"
                            : "bg-slate-700/60 text-slate-300"
                        }`}
                      >
                        {r}
                      </span>
                    ))}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {p.bio}
                  </p>
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${focus} mt-3 inline-flex items-center gap-1.5 rounded text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300`}
                    >
                      View profile
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA + contact */}
      <section aria-labelledby="join-h" className="border-t border-slate-800">
        <div className={wrap}>
          <div className="grid gap-8 rounded-3xl border border-cyan-500/20 bg-slate-800/50 p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h2
                id="join-h"
                className={`${sora.className} text-2xl font-extrabold sm:text-3xl`}
              >
                Register for Innovation AI
              </h2>
              <p className="mt-2 max-w-lg text-slate-400">
                Ship a working AI product between January 15 and January 22,
                2027.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={DEVPOST}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${sora.className} ${focus} inline-flex items-center justify-center gap-2 rounded-full bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-500`}
                >
                  Open Devpost
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className={`${focus} inline-flex items-center justify-center rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-600/60 hover:text-cyan-400`}
                >
                  Contact the team
                </Link>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-slate-300 lg:border-l lg:border-slate-700/70 lg:pl-8">
              <li>
                <a
                  href="mailto:buttnetworksofficial@gmail.com"
                  className={`${focus} inline-flex items-center gap-3 break-all rounded hover:text-cyan-400`}
                >
                  <Mail
                    size={16}
                    className="shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  buttnetworksofficial@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923004907243"
                  className={`${focus} inline-flex items-center gap-3 rounded hover:text-cyan-400`}
                >
                  <Phone
                    size={16}
                    className="shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  +92 300 4907243
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/buttnetworks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${focus} inline-flex items-center gap-3 rounded hover:text-cyan-400`}
                >
                  <Globe
                    size={16}
                    className="shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  @buttnetworks on Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
