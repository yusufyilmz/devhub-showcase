import { getMessages } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { CTABlock } from "../cta-section/CTABlock";
import type { HomeCTASectionOptions } from "./types";

export function HomeCTASection({ action, locale = "en" }: HomeCTASectionOptions) {
  const { homeCTASection } = getMessages(locale).home;
  return (
    <CTABlock
      actions={
        <StudioButton
          className="home-button home-button-primary"
          href={action.href}
          variant="default"
        >
          {action.label} <span aria-hidden="true">↗</span>
        </StudioButton>
      }
      description={homeCTASection.description}
      eyebrow={homeCTASection.eyebrow}
      headingId="home-cta-title"
      note={homeCTASection.note}
      title={
        <>
          {homeCTASection.title1}
          <br />
          {homeCTASection.title2}
          <span className="home-final-period">.</span>
        </>
      }
      variant="landing"
    />
  );
}
