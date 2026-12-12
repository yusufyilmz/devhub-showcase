import type { Locale } from "@shared/i18n";
import { getMessages } from "@shared/i18n";
import { Brand } from "@shared/ui/brand";
import { buttonVariants } from "@shared/ui/button";
import { SectionHeading } from "@shared/ui/section-heading";
import { SkipLink } from "@shared/ui/skip-link";
import { HomeFooter } from "@shared/ui_old/home-section";
import { SectionFrame } from "@shared/ui_old/sections/section";
import { ThemeToggle } from "@shared/ui_old/theme";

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
    <div className="min-h-screen bg-background text-foreground">
      <SkipLink href="#legal-content">{document.title}</SkipLink>
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-md px-md py-lg">
        <Brand aria-label="MyDevStudio home" href="/" />
        <div className="flex items-center gap-sm">
          <ThemeToggle />
          <a className={buttonVariants({ variant: "outline" })} href="/login">
            {legal.signIn}
          </a>
        </div>
      </header>
      <main className="px-md py-xl sm:py-2xl" id="legal-content">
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
      </main>
      <HomeFooter
        action={{ href: "/login", label: legal.signIn, signedIn: false }}
        locale={locale}
      />
    </div>
  );
}
