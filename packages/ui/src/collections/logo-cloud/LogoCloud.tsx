import type { ComponentProps } from "react";

import { cn } from "../../theme/cn";
import { LogoCloudTile } from "./LogoCloudTile";

export type LogoCloudItem = {
  /** Text name, shown when there is no image. */
  name?: string;
  /** Image source for the logo mark. */
  src?: string;
  /** Accessible name for the image, required with `src`. */
  alt?: string;
  href?: string;
};

export type LogoCloudProps = Omit<ComponentProps<"ul">, "children"> & {
  logos: LogoCloudItem[];
  /** Accessible name for the list of logos. */
  label?: string;
};

/** Shows client or partner logos in a responsive grid of equal tiles. */
export function LogoCloud({ className, label = "Logos", logos, ...props }: LogoCloudProps) {
  if (logos.length === 0) return null;

  return (
    <ul
      aria-label={label}
      className={cn(
        "grid grid-cols-2 gap-md min-[476px]:grid-cols-3 min-[968px]:grid-cols-6",
        className,
      )}
      data-slot="logo-cloud"
      {...props}
    >
      {logos.map((logo, index) => (
        <LogoCloudTile href={logo.href} key={logo.src ?? logo.name ?? index}>
          {logo.src ? (
            // biome-ignore lint/performance/noImgElement: logo sizes come from the client, so the image stays a plain img.
            <img alt={logo.alt ?? ""} className="max-h-8 w-auto object-contain" src={logo.src} />
          ) : (
            logo.name
          )}
        </LogoCloudTile>
      ))}
    </ul>
  );
}
