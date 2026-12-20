import Link from "next/link";
import { ExternalLink, Globe, Mail, Phone } from "lucide-react";
import { sora } from "@/lib/fonts";
import { btnPrimary, focus, wrap } from "@/lib/ui";
import { DEVPOST, contact } from "@/Data/config";

const iconCls = "shrink-0 text-cyan-400";

export function JoinCta() {
  return (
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
              Ship a working AI product between January 15 and January 22, 2027.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={DEVPOST}
                target="_blank"
                rel="noopener noreferrer"
                className={`${sora.className} ${focus} ${btnPrimary}`}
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
                href={`mailto:${contact.email}`}
                className={`${focus} inline-flex items-center gap-3 break-all rounded hover:text-cyan-400`}
              >
                <Mail size={16} className={iconCls} aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.phoneHref}
                className={`${focus} inline-flex items-center gap-3 rounded hover:text-cyan-400`}
              >
                <Phone size={16} className={iconCls} aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`${focus} inline-flex items-center gap-3 rounded hover:text-cyan-400`}
              >
                <Globe size={16} className={iconCls} aria-hidden="true" />
                @innovationaihackathon on Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
