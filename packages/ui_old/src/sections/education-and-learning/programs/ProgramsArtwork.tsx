import "./programs.css";

export type ProgramIllustration = "grove-vase" | "field-window" | "home-house";

export type ProgramsArtworkProps = {
  illustration: ProgramIllustration;
  crop?: "wide" | "phone";
  alt?: string;
};

export function ProgramsArtwork({ illustration, crop = "wide", alt }: ProgramsArtworkProps) {
  return (
    <div
      aria-hidden={alt ? undefined : true}
      aria-label={alt || undefined}
      className="programs-artwork"
      data-crop={crop}
      data-illustration={illustration}
      role="img"
    />
  );
}
