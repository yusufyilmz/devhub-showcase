import { ArrowDown, ArrowUpRight, Check, Download, FileText } from "lucide-react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { getNameInitials } from "@internal/types";
import { Background } from "@mystudio/ui/background";
import { Button } from "@mystudio/ui/button";
import { Media } from "@mystudio/ui/media";
import { PageHeading } from "@mystudio/ui/page-heading";
import { PageMain } from "@mystudio/ui/page-shell";
import { ThemeScope } from "@mystudio/ui/theme-scope";

import { Navigation } from "../../navigation/components/Navigation";
import { homeCopy } from "../constants/copy";
import { examples } from "../constants/examples";

function FeaturedPortfolio({ locale }: { locale: Locale }) {
  const { href, profile, category } = examples[0];
  const copy = homeCopy[locale];
  return (
    <div className="relative isolate mx-auto w-full max-w-[34rem]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 m-auto aspect-square w-[98%] rounded-full border border-primary/30 ring-1 ring-primary/10 ring-offset-[2rem] ring-offset-transparent"
      >
        <span className="absolute top-0 left-1/2 size-3 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_16px_var(--primary)]" />
      </div>
      <ThemeScope
        brand="violet"
        className="mx-3 overflow-hidden rounded-2xl border border-border shadow-xl sm:mx-8"
        mode="light"
        theme="paper"
      >
        <a
          aria-label={copy.open}
          className="group block outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary"
          href={href}
          lang="en"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-3 sm:px-7">
            <span className="font-semibold tracking-tight">{profile.name}</span>
            <span aria-hidden="true" className="font-mono text-[10px] tracking-wider uppercase">
              Work　 About　 CV ↗
            </span>
          </div>
          <div className="p-5 sm:p-7">
            <p className="text-xs font-medium text-muted-foreground">{profile.title}</p>
            <p className="my-3 max-w-[16ch] font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.04] tracking-tight text-balance">
              {category}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {profile.projects.map((project) => (
                <div key={project.id}>
                  <Media
                    className="overflow-hidden rounded-lg border-0 p-0 shadow-none [&_img]:rounded-lg"
                    imageUrl={project.coverImage ?? undefined}
                    title={project.name}
                  />
                  <p className="mt-2 text-xs font-medium">{project.name}</p>
                </div>
              ))}
            </div>
            <span
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 group-hover:underline"
              lang={locale}
            >
              {copy.open}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </div>
        </a>
      </ThemeScope>
      <div className="relative -mt-2 flex justify-end sm:-mt-11">
        <Button
          className="h-auto gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground shadow-lg hover:bg-muted"
          href={`${href}/cv.pdf`}
          variant="outline"
        >
          <FileText aria-hidden="true" className="text-primary" />
          <span className="grid gap-0.5 text-left">
            {copy.download}
            <span aria-hidden="true" className="text-xs font-normal text-muted-foreground">
              {profile.name} · PDF
            </span>
          </span>
          <Download aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

function Gallery({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  return (
    <section
      aria-labelledby="gallery-title"
      className="mx-auto max-w-[80rem] scroll-mt-8 px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
      id="examples"
    >
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl" id="gallery-title">
        {copy.gallery}
      </h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">{copy.examples}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {examples.map(({ href, profile, theme }) => (
          <a
            aria-label={profile.name}
            className="group grid min-w-0 content-start gap-4 rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            href={href}
            key={href}
            lang="en"
          >
            <ThemeScope
              className="overflow-hidden rounded-2xl border border-border p-4 shadow-sm transition-shadow group-hover:shadow-md motion-reduce:transition-none"
              mode={profile.appearance?.defaultTheme === "light" ? "light" : "dark"}
              theme={theme}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-bold tracking-tight">{getNameInitials(profile.name)}.</span>
                <span aria-hidden="true" className="font-mono text-[10px] uppercase">
                  Work　 About　 CV
                </span>
              </div>
              <Media
                className="overflow-hidden rounded-xl border-0 p-0 shadow-none"
                imageUrl={profile.projects[0]?.coverImage ?? undefined}
                title={profile.projects[0]?.name ?? profile.name}
              />
            </ThemeScope>
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold group-hover:underline">{profile.name}</h3>
                <p className="text-sm text-muted-foreground">{profile.title}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-primary" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Home({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const { homeHeroSection: shared } = getMessages(locale).home;
  const intro = {
    heading: { accent: copy.accent, eyebrow: copy.eyebrow, level: 1, title: copy.title },
    role: "cinematic",
  } as const;
  return (
    <>
      <Navigation locale={locale} />
      <PageMain className="block p-0" width="full">
        <Background
          className="-mt-24 border-b border-border pt-24"
          effect="aurora"
          gradient="platform"
          radius="none"
        >
          <div className="mx-auto grid max-w-[80rem] items-center gap-16 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:px-10 lg:py-32">
            <div className="min-w-0">
              <PageHeading
                actions={
                  <>
                    <Button href={locale === "tr" ? "/start?lang=tr" : "/start"} size="lg">
                      {shared.createPortfolio} <ArrowUpRight aria-hidden="true" />
                    </Button>
                    <Button className="px-0" href="#examples" variant="link">
                      {shared.exploreExamples} <ArrowDown aria-hidden="true" />
                    </Button>
                  </>
                }
                className="[&_h1]:text-[clamp(2.6rem,6.1vw,5.5rem)] [&_h1]:tracking-[-0.06em]"
                {...intro}
              >
                <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {copy.description}
                </p>
              </PageHeading>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground sm:text-sm">
                {[shared.privateUntilPublish, copy.review].map((note) => (
                  <span className="inline-flex items-center gap-1.5" key={note}>
                    <Check aria-hidden="true" className="size-4 text-primary" />
                    {note}
                  </span>
                ))}
              </div>
            </div>
            <FeaturedPortfolio locale={locale} />
          </div>
        </Background>
        <Gallery locale={locale} />
      </PageMain>
    </>
  );
}
