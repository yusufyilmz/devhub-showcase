import "./home.css";

import { getMessages } from "@shared/i18n";

import { CTABlock } from "../../actions/cta-block/CTABlock";
import { StudioButton } from "../../actions/studio-button";
import type { HomeCTASectionOptions } from "./types";

export function HomeCTASection({ action, createHref, locale = "en" }: HomeCTASectionOptions) {
  const { homeCTASection, homeFooter } = getMessages(locale).home;
  return (
    <CTABlock
      actions={
        <StudioButton
          className="home-button home-button-primary"
          href={createHref ?? action.href}
          variant="default"
        >
          {createHref ? homeFooter.createWebsite : action.label} <span aria-hidden="true">↗</span>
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
