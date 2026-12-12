import { getNameInitials } from "@shared/config";

import { brandStyles } from "./styles";

/** The page owner's initials with an accent dot, e.g. "YY.", used by the header and footer. */
export function Wordmark({
  name,
  href = "#",
  size = "md",
}: {
  name: string;
  href?: string;
  size?: "md" | "lg";
}) {
  return (
    <a
      aria-label={name}
      className={size === "lg" ? brandStyles.wordmarkLarge : brandStyles.ownerWordmark}
      href={href}
    >
      {getNameInitials(name)}
      <span aria-hidden="true" className={brandStyles.wordmarkDot}>
        .
      </span>
    </a>
  );
}
