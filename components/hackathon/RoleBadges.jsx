export function RoleBadges({ roles }) {
  return (
    <ul className="mt-1.5 flex flex-wrap gap-1.5">
      {roles.map((r) => (
        <li
          key={r}
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            r === "Judge"
              ? "bg-cyan-500/15 text-cyan-300"
              : "bg-slate-700/60 text-slate-300"
          }`}
        >
          {r}
        </li>
      ))}
    </ul>
  );
}
