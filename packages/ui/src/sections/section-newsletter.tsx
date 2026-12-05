import { ArrowUpRight } from "lucide-react";

import { getPortfolioCopy } from "@shared/config";
import { safeLink } from "@shared/utils";

import { StudioButton } from "../buttons/studio-button";
import type { SpecialViewOptions } from "./section-presentation-types";

/** Newsletter section: a subscribe button that opens the owner's sign-up link. */
export function SectionNewsletterView({ section, language }: SpecialViewOptions) {
  const text = getPortfolioCopy(language);
  const options = section.options ?? {};
  if (!options.actionUrl || !safeLink(options.actionUrl)) return null;
  return (
    <StudioButton
      className="w-fit"
      endIcon={<ArrowUpRight />}
      href={options.actionUrl}
      variant="default"
    >
      {text.subscribe}
    </StudioButton>
  );
}
