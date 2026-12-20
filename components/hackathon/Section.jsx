import { section, wrap } from "@/lib/ui";

export function Section({ id, headingId, children }) {
  return (
    <section id={id} aria-labelledby={headingId} className={section}>
      <div className={wrap}>{children}</div>
    </section>
  );
}
