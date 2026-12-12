import "./public-page-unavailable.css";

import { House, Lock, LogIn } from "lucide-react";

import { getMessages, type Locale } from "@shared/i18n";
import { Background } from "@shared/ui/background";
import { Button } from "@shared/ui/button";
import { Card } from "@shared/ui/card";

export function PublicPageUnavailable({
  locale,
  platformOrigin,
}: {
  locale: Locale;
  platformOrigin?: string;
}) {
  const copy = getMessages(locale).pages.publicPageUnavailable;
  const home = locale === "tr" ? "/tr" : "/";

  return (
    <main
      aria-labelledby="page-unavailable-title"
      className="relative isolate grid min-h-dvh w-full place-items-center bg-background px-4 py-xl text-foreground"
      data-brand="platform"
      data-theme="dark"
      lang={locale}
    >
      <Background
        aria-hidden="true"
        className="public-page-unavailable-spotlight pointer-events-none absolute inset-x-0 top-0 -z-10 h-[26.25rem] max-h-full sm:h-full"
        effect="spotlight"
        radius="none"
        surface="transparent"
      />
      <Card
        className="grid w-full max-w-[32.5rem] justify-items-center gap-4 rounded-lg border-border px-6 py-8 text-center shadow-lg"
        interaction="static"
        layout="custom"
      >
        <span className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground">
          <Lock aria-hidden="true" className="size-[1.375rem]" />
        </span>
        <p className="font-mono text-muted-foreground text-xs uppercase">{copy.eyebrow}</p>
        <h1
          className="text-balance text-2xl font-semibold leading-tight tracking-tight"
          id="page-unavailable-title"
        >
          {copy.title}
        </h1>
        <p className="text-base leading-normal text-muted-foreground">{copy.message}</p>
        <Button
          className="w-full"
          href={platformOrigin ? new URL(home, platformOrigin).href : home}
          presentation="expressive"
          startIcon={<House aria-hidden="true" />}
          variant="primary"
        >
          {copy.goHome}
        </Button>
        <Button
          className="min-h-[46px] w-full"
          href={platformOrigin ? new URL("/login", platformOrigin).href : "/login"}
          presentation="expressive"
          size="lg"
          startIcon={<LogIn aria-hidden="true" />}
          variant="outline"
        >
          {copy.signIn}
        </Button>
      </Card>
    </main>
  );
}
