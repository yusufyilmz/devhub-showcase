import "./public-page-unavailable.css";

import { House, Lock, LogIn } from "lucide-react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Background } from "../background";

const defaults = {
  eyebrow: "Page unavailable",
  goHome: "Go to homepage",
  message:
    "If you own this page, sign in to check its visibility. Otherwise, you can return to MyStudio.",
  signIn: "Owner sign in",
  title: "This page isn’t available.",
};

/** Offer a safe way home or an owner sign-in link when a site cannot be displayed. */
export function PublicPageUnavailable({
  locale = "en",
  labels,
  homeHref = "/",
  signInHref,
}: {
  locale?: string;
  labels?: Partial<typeof defaults>;
  homeHref?: string;
  signInHref: string;
}) {
  const copy = { ...defaults, ...labels };

  return (
    <section
      aria-labelledby="page-unavailable-title"
      className="relative isolate grid min-h-dvh w-full place-items-center bg-background px-4 py-xl text-foreground"
      data-mode="dark"
      data-theme="platform"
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
          href={homeHref}
          startIcon={<House aria-hidden="true" />}
          variant="primary"
        >
          {copy.goHome}
        </Button>
        <Button
          className="min-h-[46px] w-full"
          href={signInHref}
          size="lg"
          startIcon={<LogIn aria-hidden="true" />}
          variant="outline"
        >
          {copy.signIn}
        </Button>
      </Card>
    </section>
  );
}
