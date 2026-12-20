import { ExternalLink } from "lucide-react";
import { focus } from "@/lib/ui";

export function ProfileLink({ href, name }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${focus} mt-3 inline-flex items-center gap-1.5 rounded text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300`}
    >
      View profile
      <span className="sr-only"> of {name}</span>
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}
