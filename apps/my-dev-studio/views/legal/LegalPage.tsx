import type { Locale } from "@shared/i18n";
import { getMessages } from "@shared/i18n";
import { PlatformLayout } from "@shared/ui/platform-layout";
import { SectionHeading } from "@shared/ui/section-heading";
import { SectionFrame } from "@shared/ui_old/sections/section";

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
    <PlatformLayout contentId="legal-content" locale={locale} mainClassName="px-md py-xl sm:py-2xl">
      <SectionFrame
        heading={
          <SectionHeading
            description={document.description}
            eyebrow={legal.lastUpdated}
            id="legal-heading"
            level={1}
            title={document.title}
          />
        }
        width="reading"
      >
        <div className="grid gap-xl text-sm leading-relaxed sm:text-base">
          {document.sections.map((section) => (
            <section className="grid gap-sm" key={section.title}>
              <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
              <p className="text-muted-foreground">{section.body}</p>
            </section>
          ))}
          <SectionFrame surface="card">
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
          </SectionFrame>
        </div>
      </SectionFrame>
    </PlatformLayout>
  );
}
