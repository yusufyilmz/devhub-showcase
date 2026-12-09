import { ArrowUpRight } from "lucide-react";

import { getPortfolioCopy } from "@shared/types";
import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import type { SpecialViewOptions } from "../../types";

/** Newsletter section: a subscribe button that opens the owner's sign-up link. */
export function SectionNewsletterView({ section, language }: SpecialViewOptions) {
  const text = getPortfolioCopy(language);
  const options = section.options ?? {};
  if (!options.actionUrl || !safeLink(options.actionUrl)) return null;
  return (
    <div className="newsletter-signup-action">
      <StudioButton
        className="w-full rounded-full"
        endIcon={<ArrowUpRight />}
        href={options.actionUrl}
        variant="primary"
      >
        {text.subscribe}
      </StudioButton>
    </div>
  );
}
