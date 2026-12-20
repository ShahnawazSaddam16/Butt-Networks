import Image from "next/image";
import { sora } from "@/lib/fonts";

const SIZES = {
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-base",
};
const SIZE_HINT = { md: "48px", lg: "64px" };

const initials = (name) =>
  name
    .replace("M. ", "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/** Server component. Shows the webp headshot, or initials when there is no photo. */
export function Avatar({ person, size = "md" }) {
  const box = SIZES[size];

  if (person.photo) {
    return (
      <Image
        src={person.photo}
        alt={`Photo of ${person.name}`}
        width={128}
        height={128}
        sizes={SIZE_HINT[size]}
        className={`${box} sh
        rink-0 rounded-full object-cover ring-1 ring-cyan-600/30`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${sora.className} ${box} flex shrink-0 items-center justify-center rounded-full bg-cyan-600/15 font-bold text-cyan-300 ring-1 ring-cyan-600/30`}
    >
      {initials(person.name)}
    </span>
  );
}
