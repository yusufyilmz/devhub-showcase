"use client";

import { type FormEvent, startTransition, useActionState, useEffect, useState } from "react";

import type { Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { ArrowLeft, Lock } from "@mystudio/ui/icons";
import { RadioButton, RadioGroup } from "@mystudio/ui/radio-group";
import { StudioPage } from "@mystudio/ui/studio";
import { Switch } from "@mystudio/ui/switch";
import { TextField } from "@mystudio/ui/text-field";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";
import { WizardStepper } from "@mystudio/ui/wizard-stepper";

import {
  type PageForgeLookBrand,
  type PageForgeLookId,
  pageForgeLooks,
} from "../../catalog/templates/looks";
import type { PageForgeStarter } from "../../catalog/templates/templates";
import { SiteHandleField } from "../shared/SiteFields";
import type { StarterApplyIssue } from "./StarterApplyForm";
import { StarterPreview, starterHeadline } from "./StarterPreview";
import { startLabels } from "./start-messages";

type Device = "desktop" | "phone";

export function MakeItYours({
  action,
  backHref,
  locale = "en",
  requestId,
  starter,
}: {
  action: (previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>;
  backHref: string;
  locale?: Locale;
  requestId: string;
  starter: PageForgeStarter;
}) {
  const labels = startLabels(locale);
  const [issue, submit, pending] = useActionState(action, null);
  const pages = starter.pages.map((page) => ({
    key: page.key,
    optional: page.optional ?? false,
    title: page.document.title,
  }));
  const home = pages[0]?.key ?? "";
  const [title, setTitle] = useState(() => starterHeadline(starter));
  const [look, setLook] = useState<PageForgeLookId>(starter.look ?? "warm");
  const [included, setIncluded] = useState(() =>
    pages.filter((page) => page.key === home || !page.optional).map((page) => page.key),
  );
  const [device, setDevice] = useState<Device>("desktop");
  // Phones start with the phone preview; a desktop design scaled to 390 px is hard to read.
  // Set after mount so the server and first client render match.
  useEffect(() => {
    if (window.matchMedia?.("(max-width: 639px)").matches) setDevice("phone");
  }, []);

  function submitWithoutReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // A returned issue is a retry of the same form. Keep the chosen values in the browser.
    const form = new FormData(event.currentTarget);
    startTransition(() => submit(form));
  }

  function togglePage(key: string, checked: boolean) {
    setIncluded((current) =>
      checked ? [...current, key] : current.filter((item) => item !== key),
    );
  }

  return (
    <StudioPage width="xl">
      <div className="mx-auto grid w-full max-w-6xl gap-lg" id="apply-template">
        <div className="mx-auto grid max-w-2xl gap-sm text-center">
          <WizardStepper
            current={2}
            label={labels.stepMake}
            steps={[
              { href: `${backHref}`, title: labels.stepChoose },
              { title: labels.stepMake },
              { title: labels.stepDraft },
            ]}
          />
          <h1 className="text-4xl font-semibold">{labels.makeTitle}</h1>
          <p className="text-muted-foreground">{labels.makeIntro}</p>
        </div>

        <div className="grid gap-lg lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <form
            action={submit}
            className="grid content-start gap-md rounded-xl border border-border bg-card p-lg"
            onSubmit={submitWithoutReset}
          >
            <input name="requestId" type="hidden" value={requestId} />
            <input name="editor" type="hidden" value="simple" />
            {issue && (
              <p id="make-it-yours-issue" role="alert">
                {labels.issue[issue]}
              </p>
            )}
            <TextField
              label={labels.siteName}
              maxLength={120}
              name="title"
              onChange={(event) => setTitle(event.target.value)}
              required
              value={title}
            />
            <SiteHandleField
              aria-describedby="make-it-yours-handle-help"
              placeholder="your-site"
              required={false}
            />
            <p className="text-sm text-muted-foreground" id="make-it-yours-handle-help">
              {labels.handleHelp}
            </p>
            <RadioGroup
              aria-label={labels.lookLabel}
              name="look"
              onValueChange={(value) => setLook(value as PageForgeLookId)}
              value={look}
            >
              {pageForgeLooks.map(({ brand, id }) => (
                <RadioButton
                  key={id}
                  label={
                    <span className="inline-flex items-center gap-xs">
                      <LookSwatch brand={brand} />
                      {labels.looks[id]}
                    </span>
                  }
                  value={id}
                />
              ))}
            </RadioGroup>
            <fieldset className="grid gap-xs">
              <legend className="text-sm font-medium">{labels.pagesLabel}</legend>
              {pages.map((page, index) => (
                <div className="flex items-center justify-between gap-sm" key={page.key}>
                  <span className="grid text-sm">
                    <strong>{page.title}</strong>
                    {index === 0 && (
                      <small className="text-muted-foreground">{labels.homeOnly}</small>
                    )}
                  </span>
                  <Switch
                    aria-label={page.title}
                    checked={included.includes(page.key)}
                    disabled={index === 0}
                    onCheckedChange={(checked) => togglePage(page.key, checked)}
                  />
                </div>
              ))}
            </fieldset>
            {included.map((key) => (
              <input key={key} name="page" type="hidden" value={key} />
            ))}
            <input name="home" type="hidden" value={home} />
            <p className="flex items-center gap-xs text-sm text-muted-foreground">
              <Lock size={14} />
              {labels.privateUntilPublish}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <Button href={backHref} variant="ghost">
                <ArrowLeft />
                {labels.backToCreate}
              </Button>
              <Button disabled={pending || !included.length} type="submit">
                {pending ? labels.submitting : labels.blankSubmit}
              </Button>
            </div>
          </form>

          <section aria-label={labels.draftPreview} className="grid content-start gap-sm">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <p className="font-medium">{title}</p>
              <fieldset className="m-0 flex gap-xs border-0 p-0">
                <legend className="sr-only">{labels.draftPreview}</legend>
                {(["desktop", "phone"] as const).map((item) => (
                  <Button
                    aria-pressed={device === item}
                    key={item}
                    onClick={() => setDevice(item)}
                    size="sm"
                    type="button"
                    variant={device === item ? "primary" : "ghost"}
                  >
                    {item === "desktop" ? labels.desktop : labels.phone}
                  </Button>
                ))}
              </fieldset>
            </div>
            <StarterPreview
              device={device}
              look={look}
              pages={included}
              size="large"
              starter={starter}
              title={title.trim() || starter.label}
            />
          </section>
        </div>
      </div>
    </StudioPage>
  );
}

/** A dot in the look's own colour: its primary token is read inside a scope set to that brand. */
function LookSwatch({ brand }: { brand: PageForgeLookBrand }) {
  return (
    <ThemeScopeProvider brand={brand} className="inline-flex" mode="light">
      <span aria-hidden="true" className="block size-4 rounded-full bg-primary" />
    </ThemeScopeProvider>
  );
}
