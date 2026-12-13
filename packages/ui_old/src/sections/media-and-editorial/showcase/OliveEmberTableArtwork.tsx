import { cn } from "cn";

const artwork = "/artwork/editorial/olive-ember.svg";

export function OliveEmberTableArtwork({
  className,
  alt = "",
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <div className={cn("aspect-[3/2] w-60 max-w-full overflow-hidden", className)}>
      {/* biome-ignore lint/performance/noImgElement: This shared UI component has no Next.js dependency. */}
      <img
        alt={alt}
        className="block size-full object-cover"
        height={180}
        src={artwork}
        width={240}
      />
    </div>
  );
}
