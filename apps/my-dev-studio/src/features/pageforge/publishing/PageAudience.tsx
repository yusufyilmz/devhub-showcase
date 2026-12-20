"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";

import { format, getMessages, type Locale } from "@internal/config/i18n";
import { Badge } from "@mydevstudio/ui/badge";
import { Button } from "@mydevstudio/ui/button";
import { Chip } from "@mydevstudio/ui/chip";
import { Globe, Lock } from "@mydevstudio/ui/icons";

import { pagePath, previewPath, releasePath, sitePath } from "@/features/pageforge/routes";

type Props = {
  audience: "private" | "public";
  home: boolean;
  inMenu: boolean;
  livePath?: string;
  liveTitle?: string;
  locale: Locale;
  nextPath?: string;
  pageId: string;
  result?: string;
  save: (form: FormData) => Promise<void>;
  siteId: string;
  sourceUnavailable?: boolean;
  title: string;
  token: string;
};

function Save({ label, unchanged }: { label: string; unchanged: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button disabled={pending || unchanged} loading={pending} type="submit">
      {label}
    </Button>
  );
}

export function PageAudience({
  audience,
  home,
  inMenu,
  livePath,
  liveTitle,
  locale,
  nextPath,
  pageId,
  result,
  save,
  siteId,
  sourceUnavailable,
  title,
  token,
}: Props) {
  const copy = getMessages(locale).pages.audience;
  const [choice, setChoice] = useState(audience);
  const available = choice === "public" && !sourceUnavailable;
  const states = [
    { label: copy.live, name: liveTitle, path: livePath, visible: Boolean(livePath) },
    { label: copy.after, name: title, path: nextPath, visible: available },
  ];
  return (
    <main
      className="mx-auto grid w-full max-w-5xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <Button className="w-fit" href={pagePath(siteId, pageId)} variant="link">
        {copy.back}
      </Button>
      <h1 className="max-w-2xl text-3xl font-semibold wrap-anywhere md:text-5xl">
        {format(copy.title, { title })}
      </h1>
      <div aria-live="polite" className="grid gap-md md:grid-cols-2">
        {states.map(({ label, visible, path, name }, index) => {
          const Icon = visible ? Globe : Lock;
          return (
            <section className="grid min-w-0 content-start gap-sm" key={label}>
              <Badge className="w-fit" variant={index === 0 ? "secondary" : "default"}>
                {label} · {visible ? copy.public : copy.private}
              </Badge>
              <div className="grid min-w-0 gap-md rounded-xl border border-border bg-card p-lg">
                <Icon aria-hidden="true" size={24} />
                <h2 className="text-xl font-semibold wrap-anywhere">
                  {visible ? name : copy.unavailable}
                </h2>
                <p className="text-sm wrap-anywhere text-muted-foreground">
                  {visible ? (path ?? copy.address) : copy.hidden}
                </p>
              </div>
            </section>
          );
        })}
      </div>
      <form action={save} className="grid gap-md">
        <input name="token" type="hidden" value={token} />
        <input name="audience" type="hidden" value={choice} />
        <fieldset className="grid gap-sm">
          <legend className="mb-sm text-xl font-semibold">{copy.choose}</legend>
          <div className="flex flex-wrap gap-sm">
            <Chip
              label={copy.privateOption}
              onClick={() => setChoice("private")}
              selected={choice === "private"}
            />
            <Chip
              label={copy.publicOption}
              onClick={() => setChoice("public")}
              selected={choice === "public"}
            />
          </div>
          {available && <p>{inMenu ? copy.listed : copy.unlisted}</p>}
          {choice === "public" && sourceUnavailable && <p>{copy.source}</p>}
          {home && !available && (
            <div>
              <p>{copy.home}</p>
              <Button href={`${sitePath(siteId)}#settings`} variant="link">
                {copy.replace}
              </Button>
            </div>
          )}
        </fieldset>
        <p className="text-sm text-muted-foreground">{copy.note}</p>
        {result === "saved" && choice === audience && <p role="status">{copy.saved}</p>}
        {(result === "stale" || result === "paused" || result === "invalid") && (
          <p role="alert">{copy[result]}</p>
        )}
        <div className="flex flex-wrap gap-sm">
          <Save label={copy.save} unchanged={choice === audience} />
          <Button href={previewPath(siteId, pageId)} variant="outline">
            {copy.preview}
          </Button>
          <Button href={releasePath(siteId)} variant="link">
            {copy.review}
          </Button>
        </div>
      </form>
    </main>
  );
}
