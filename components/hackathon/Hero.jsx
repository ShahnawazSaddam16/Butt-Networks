import { ExternalLink } from "lucide-react";
import Countdown from "@/app/hackathon/countdown";
import { sora } from "@/lib/fonts";
import { btnPrimary, focus } from "@/lib/ui";
import { DEVPOST } from "@/Data/config";
import { facts, navLinks } from "@/Data/content";

const rise = "motion-safe:animate-fade-rise";

export function Hero() {
  return (
    <section className="pt-28 pb-14 sm:pt-32 sm:pb-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14 lg:px-8">
        <div>
          <p
            className={`${rise} text-sm font-medium text-cyan-400`}
            style={{ animationDelay: "40ms" }}
          >
            Online hackathon by Butt Networks
          </p>
          <h1
            className={`${sora.className} ${rise} mt-3 text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl md:text-7xl`}
            style={{ animationDelay: "120ms" }}
          >
            Innovation AI
          </h1>
          <p
            className={`${sora.className} ${rise} mt-3 text-xl font-semibold text-slate-200 sm:text-2xl`}
            style={{ animationDelay: "180ms" }}
          >
            Innovate. Build. Ship with AI.
          </p>
          <p
            className={`${rise} mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg`}
            style={{ animationDelay: "240ms" }}
          >
            Turn an idea into a working AI-powered product in one week—from
            autonomous agents and climate or retail tools to everyday web and
            mobile apps. Any language, framework, or AI model is welcome, solo
            or in a team.
          </p>

          <div
            className={`${rise} mt-8 flex flex-col gap-3 sm:flex-row sm:items-center`}
            style={{ animationDelay: "320ms" }}
          >
            <a
              href={DEVPOST}
              target="_blank"
              rel="noopener noreferrer"
              className={`${sora.className} ${focus} ${btnPrimary}`}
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
            className={`${rise} mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400`}
            style={{ animationDelay: "380ms" }}
          >
            {navLinks.map(([href, label]) => (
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
          className={`${rise} rounded-2xl border border-slate-700/70 bg-slate-800/50 p-5 sm:p-6`}
          style={{ animationDelay: "300ms" }}
        >
          <Countdown />
          <dl className="mt-6 divide-y divide-slate-700/60 border-t border-slate-700/60">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 sm:grid-cols-[7.5rem_1fr]"
              >
                <dt className="text-sm text-slate-400">{fact.label}</dt>
                <dd>
                  <p className="text-sm font-semibold text-white">{fact.value}</p>
                  {fact.note ? (
                    <p className="mt-0.5 text-sm text-slate-400">{fact.note}</p>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
