import Image from "next/image";

const accents = ["clay", "saffron", "leaf", "coffee", "plum", "teal"] as const;

export type DishAccent = (typeof accents)[number];

export function accentFor(index: number): DishAccent {
  return accents[((index % accents.length) + accents.length) % accents.length];
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function DishImage({
  image,
  name,
  accent = "clay",
  sizes = "(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw",
  priority = false,
}: {
  image: string | null;
  name: string;
  accent?: DishAccent;
  sizes?: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <span className="dishMedia dishMediaPhoto">
        <Image
          src={`/api/media/${image}`}
          alt={name}
          fill
          unoptimized
          priority={priority}
          sizes={sizes}
          className="dishPhoto"
        />
      </span>
    );
  }
  return (
    <span className={`dishMedia dishFallback accent-${accent}`} aria-hidden="true">
      <span className="dishFallbackRings" />
      <span className="dishFallbackMark">{initials(name) || "SG"}</span>
      <span className="dishFallbackLabel">Sheger Gebeta</span>
    </span>
  );
}
