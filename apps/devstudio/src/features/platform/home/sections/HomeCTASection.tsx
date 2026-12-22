import "./home.css";

import { getMessages } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { CTABlock } from "@mystudio/ui/cta-block";

import { homePrimaryButtonClass } from "./styles";
import type { HomeActionProps } from "./types";

export function HomeCTASection({ action, createHref, locale = "en" }: HomeActionProps) {
  const { homeCTASection, homeFooter } = getMessages(locale).home;
  return (
    <CTABlock
      actions={
        <Button
          className={homePrimaryButtonClass}
          href={createHref ?? action.href}
          variant="primary"
        >
          {createHref ? homeFooter.createWebsite : action.label} <span aria-hidden="true">↗</span>
        </Button>
      }
      className="home-container mb-2xl"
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
