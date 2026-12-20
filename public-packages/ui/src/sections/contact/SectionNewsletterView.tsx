import "./newsletter-section.css";

import { ArrowUpRight } from "lucide-react";

import { Button } from "../../actions/button";
import { getPortfolioCopy } from "../../portfolio/languages";
import { safeLink as isWebLink } from "../../utils/safe-link";
import type { SpecialViewOptions } from "../types";

/** Newsletter section: a subscribe button that opens the owner's sign-up link. */
export function SectionNewsletterView({ section, language }: SpecialViewOptions) {
  const text = getPortfolioCopy(language);
  const options = section.options ?? {};
  if (!options.actionUrl || !isWebLink(options.actionUrl)) return null;
  return (
    <div className="newsletter-signup-action">
      <Button
        className="w-full rounded-full"
        endIcon={<ArrowUpRight />}
        href={options.actionUrl}
        variant="primary"
      >
        {text.subscribe}
      </Button>
    </div>
  );
}
