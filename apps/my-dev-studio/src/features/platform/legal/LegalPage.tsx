import type { Locale } from "@internal/config/i18n";
import { getMessages } from "@internal/config/i18n";
import { Card } from "@mydevstudio/ui/card";
import { PlatformLayout } from "@mydevstudio/ui/platform-layout";
import { Section } from "@mydevstudio/ui/section";
import { SectionHeading } from "@mydevstudio/ui/section-heading";

import { platformLayoutLabels } from "@/lib/i18n/layout-labels";

export function LegalPage({
  policy,
  locale = "en",
}: {
  policy: "privacy" | "terms";
  locale?: Locale;
}) {
  const legal = getMessages(locale).legal;
  const document = legal[policy];
  return (
    <PlatformLayout
      contentId="legal-content"
      {...platformLayoutLabels(locale)}
      mainClassName="px-md py-xl sm:py-2xl"
    >
      <Section
        aria-labelledby="legal-heading"
        className="px-0 py-0"
        header={
          <SectionHeading
            description={document.description}
            eyebrow={legal.lastUpdated}
            id="legal-heading"
            level={1}
            title={document.title}
          />
        }
        layout="reading"
      >
        <div className="grid gap-xl text-sm leading-relaxed sm:text-base">
          {document.sections.map((section) => (
            <section className="grid gap-sm" key={section.title}>
              <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
              <p className="text-muted-foreground">{section.body}</p>
            </section>
          ))}
          <Card className="p-lg">
            <div className="grid gap-sm">
              <h2 className="text-xl font-semibold tracking-tight">{legal.contact}</h2>
              <p className="text-muted-foreground">{legal.contactDescription}</p>
              <a
                className="w-fit rounded-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                href="mailto:yilmazyu@gmail.com"
              >
                yilmazyu@gmail.com
              </a>
              {policy === "privacy" && (
                <a
                  className="w-fit rounded-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  href="https://myaccount.google.com/connections"
                >
                  Google Account
                </a>
              )}
            </div>
          </Card>
        </div>
      </Section>
    </PlatformLayout>
  );
}
