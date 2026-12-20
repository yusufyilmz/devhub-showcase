"use client";

import { useState } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import type { PageForgeDomainClaim } from "@internal/types";
import { Badge } from "@mydevstudio/ui/badge";
import { Button } from "@mydevstudio/ui/button";
import { Globe } from "@mydevstudio/ui/icons";
import { TextField } from "@mydevstudio/ui/text-field";

import { releasePath, sitePath } from "@/features/pageforge/routes";

type Action = (form: FormData) => Promise<void>;
type Props = {
  aliases: string[];
  attach: Action;
  canClaim: boolean;
  claim: PageForgeDomainClaim | null;
  detach: Action;
  hosted: string;
  locale: Locale;
  primary?: string;
  result?: string;
  siteId: string;
  verify: Action;
};

const panel = "grid min-w-0 content-start gap-md rounded-xl border border-border bg-card p-lg";
const results = [
  "detached",
  "duplicate",
  "invalid",
  "paused",
  "pending",
  "premium",
  "unavailable",
  "verified",
] as const;

function Address({
  hosted,
  locale,
  primary,
  siteId,
}: Pick<Props, "hosted" | "locale" | "primary" | "siteId">) {
  const labels = getMessages(locale).studio.addresses;
  const [copied, setCopied] = useState<boolean>();
  async function copy() {
    if (!primary) return;
    try {
      await navigator.clipboard.writeText(primary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <section className="flex min-w-0 flex-wrap items-center gap-md rounded-xl border border-primary bg-card p-lg">
      <Globe aria-hidden className="size-6 text-primary" />
      <div className="grid min-w-0 flex-1 basis-64 gap-xs">
        <h2 className="text-sm font-medium text-primary">
          {primary ? labels.primary : labels.offline}
        </h2>
        <p className="break-all text-xl font-semibold">{primary ?? hosted}</p>
        {!primary && <p>{labels.offlineHint}</p>}
        {copied === false && <p role="alert">{labels.copyError}</p>}
      </div>
      {primary ? (
        <div className="flex flex-wrap gap-sm">
          <Button onClick={copy} variant="outline">
            <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
          </Button>
          <Button href={primary}>{labels.open}</Button>
        </div>
      ) : (
        <Button href={releasePath(siteId)}>{labels.release}</Button>
      )}
    </section>
  );
}

function Claim({ claim, attach, verify, detach, canClaim, locale }: Props) {
  const labels = getMessages(locale).studio.addresses;
  if (!claim)
    return (
      <form action={attach} className={panel}>
        <h2 className="text-xl font-semibold">{labels.add}</h2>
        <TextField
          disabled={!canClaim}
          label={labels.hostname}
          maxLength={253}
          name="hostname"
          placeholder="www.example.com"
          required
        />
        <Button disabled={!canClaim} type="submit">
          {labels.claim}
        </Button>
        {!canClaim && <p>{labels.premium}</p>}
      </form>
    );
  return (
    <section className={panel}>
      <h2 className="break-all text-xl font-semibold">{claim.hostname}</h2>
      <Badge className="w-fit" variant={claim.active ? "default" : "secondary"}>
        {claim.active ? labels.verifiedLabel : labels.pendingLabel}
      </Badge>
      {claim.active && claim.verifiedUntil && (
        <p>
          {labels.renew}{" "}
          <time dateTime={claim.verifiedUntil}>
            {new Date(claim.verifiedUntil).toISOString().slice(0, 10)} UTC
          </time>
          .
        </p>
      )}
      <p>{labels.dns}</p>
      <dl className="grid gap-xs break-all rounded-lg bg-muted p-md sm:grid-cols-[auto_1fr]">
        <dt className="font-semibold">{labels.name}</dt>
        <dd>
          <code>_pageforge.{claim.hostname}</code>
        </dd>
        <dt className="font-semibold">{labels.value}</dt>
        <dd>
          <code>pageforge={claim.challenge}</code>
        </dd>
      </dl>
      {!canClaim && <p>{labels.premium}</p>}
      <div className="flex flex-wrap gap-sm">
        <form action={verify}>
          <Button disabled={!canClaim} type="submit">
            {labels.verify}
          </Button>
        </form>
        <form action={detach}>
          <Button type="submit" variant="outline">
            {labels.detach}
          </Button>
        </form>
      </div>
    </section>
  );
}

export function DomainView(props: Props) {
  const { aliases, claim, hosted, locale, primary, result, siteId } = props;
  const labels = getMessages(locale).studio.addresses;
  const message = results.find(
    (key) =>
      key === result && (key !== "verified" || claim?.active) && (key !== "detached" || !claim),
  );
  return (
    <main
      className="mx-auto grid w-full max-w-6xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div className="grid gap-xs">
        <Button className="w-fit" href={sitePath(siteId)} variant="link">
          {labels.settings}
        </Button>
        <h1 className="text-3xl font-semibold">{labels.title}</h1>
        <p className="text-muted-foreground">{labels.intro}</p>
      </div>
      {message && (
        <p role={["verified", "pending", "detached"].includes(message) ? "status" : "alert"}>
          {labels[message]}
        </p>
      )}
      <Address hosted={hosted} key={primary} locale={locale} primary={primary} siteId={siteId} />
      <div className="grid min-w-0 items-start gap-md md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Claim {...props} />
        <div className="grid min-w-0 gap-md">
          {primary && primary !== hosted && (
            <section className={panel}>
              <h2 className="text-lg font-semibold">{labels.fallback}</h2>
              <a className="break-all text-primary underline" href={hosted}>
                {hosted}
              </a>
              <p>{labels.fallbackHint}</p>
            </section>
          )}
          {!!aliases.length && (
            <section className={panel}>
              <h2 className="text-lg font-semibold">{labels.alias}</h2>
              <ul className="grid gap-sm break-all">
                {aliases.map((alias) => (
                  <li key={alias}>
                    <code>{alias}</code>
                  </li>
                ))}
              </ul>
              <p>{primary ? labels.aliasHint : labels.aliasOffline}</p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
