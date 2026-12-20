import { sora } from "@/lib/fonts";

export function Heading({ id, title, text }) {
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
