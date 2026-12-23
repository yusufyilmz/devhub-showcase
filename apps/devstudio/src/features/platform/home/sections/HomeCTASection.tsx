import { getMessages } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { CTABlock } from "@mystudio/ui/cta-block";
import { Section } from "@mystudio/ui/section";

import type { HomeActionProps } from "./types";

export function HomeCTASection({ action, createHref, locale = "en" }: HomeActionProps) {
  const { homeCTASection, homeFooter } = getMessages(locale).home;
  return (
    <Section className="mb-2xl" layout="landing">
      <CTABlock
        actions={
          <Button href={createHref ?? action.href} size="landing">
            {createHref ? homeFooter.createWebsite : action.label} <span aria-hidden="true">↗</span>
          </Button>
        }
        description={homeCTASection.description}
        eyebrow={homeCTASection.eyebrow}
        headingId="home-cta-title"
        note={homeCTASection.note}
        title={
          <>
            {homeCTASection.title1}
            <br />
            {homeCTASection.title2}.
          </>
        }
        variant="landing"
      />
    </Section>
  );
}
