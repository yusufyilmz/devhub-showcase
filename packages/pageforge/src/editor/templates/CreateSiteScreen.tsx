"use client";

import { type FormEvent, useActionState, useMemo, useState } from "react";

import type { Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { CatalogItemCard } from "@mystudio/ui/catalog-card";
import { ArrowLeft, Sparkles } from "@mystudio/ui/icons";
import { StudioPage } from "@mystudio/ui/studio";
import { TextField } from "@mystudio/ui/text-field";
import { WizardStepper } from "@mystudio/ui/wizard-stepper";

import { suggestStarters } from "../../catalog/templates/suggest-starter";
import {
  type PageForgeStarter,
  pageForgeFinishedStarters,
} from "../../catalog/templates/templates";
import { starterHeadline as headline, StarterPreview } from "./StarterPreview";
import { startLabels } from "./start-messages";

type BlankState = { title: string; error?: string };

const visibleDesigns = 6;
/** The designs the first screen leads with: a restaurant, a portfolio and a services site. */
const featuredDesigns = ["restaurant-menu", "portfolio", "local-service"];

const categories = [
  ...new Set(pageForgeFinishedStarters.map((starter) => starter.category ?? "Basics")),
];

/** A short card title: the design's own name when it is brief, otherwise its catalog label. */
function designName(starter: PageForgeStarter) {
  const name = headline(starter);
  return name.length <= 28 ? name : starter.label;
}

function designHref(sitesPath: string, starter: PageForgeStarter) {
  return `${sitesPath}/templates?starter=${starter.id}&editor=simple`;
}

function previewHref(sitesPath: string, starter: PageForgeStarter) {
  return `${sitesPath}/templates?starter=${starter.id}&preview=1&editor=simple`;
}

export function CreateSiteScreen({
  action,
  locale = "en",
  requestId,
  sitesPath,
}: {
  action: (previous: BlankState, form: FormData) => Promise<BlankState>;
  locale?: Locale;
  requestId: string;
  sitesPath: string;
}) {
  const labels = startLabels(locale);
  const base = `${sitesPath}/templates`;
  const [description, setDescription] = useState("");
  const [suggested, setSuggested] = useState<readonly PageForgeStarter[] | null>(null);
  const [category, setCategory] = useState<string>("All");
  const [blank, submitBlank, pending] = useActionState(action, { title: "" });

  function suggest(text: string) {
    setSuggested(suggestStarters(text, pageForgeFinishedStarters));
  }

  function chooseChip(index: number) {
    const text = labels.chips[index] ?? "";
    setDescription(text);
    suggest(text);
  }

  function submitDescription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    suggest(description);
  }

  const designs = useMemo(() => {
    const inCategory = pageForgeFinishedStarters.filter(
      (starter) => category === "All" || (starter.category ?? "Basics") === category,
    );
    const suggestedIds = (suggested ?? []).map(({ id }) => id);
    const rank = (id: string) => {
      const suggestion = suggestedIds.indexOf(id);
      if (suggestion >= 0) return suggestion;
      const pick = featuredDesigns.indexOf(id);
      return pick >= 0 ? suggestedIds.length + pick : Number.MAX_SAFE_INTEGER;
    };
    // Suggested designs first, then the featured picks, then the rest in catalog order.
    const ranked = inCategory
      .map((starter, index) => ({ index, rank: rank(starter.id), starter }))
      .sort((a, b) => a.rank - b.rank || a.index - b.index)
      .map(({ starter }) => starter);
    return ranked.slice(0, visibleDesigns);
  }, [category, suggested]);

  return (
    <StudioPage width="xl">
      <div className="mx-auto grid w-full max-w-5xl gap-xl">
        <div className="mx-auto grid max-w-2xl gap-md text-center">
          <WizardStepper
            current={1}
            label={labels.stepChoose}
            steps={[
              { title: labels.stepChoose },
              { title: labels.stepMake },
              { title: labels.stepDraft },
            ]}
          />
          <h1 className="text-4xl font-semibold">{labels.heading}</h1>
          <p className="text-muted-foreground">{labels.headingIntro}</p>
        </div>

        <section className="grid gap-md rounded-xl border border-border bg-card p-lg">
          <form className="grid gap-sm" onSubmit={submitDescription}>
            <TextField
              label={labels.describeLabel}
              name="description"
              onChange={(event) => setDescription(event.target.value)}
              placeholder={labels.describePlaceholder}
              textarea
              value={description}
            />
            <div>
              <Button type="submit" variant="outline">
                <Sparkles />
                {labels.suggest}
              </Button>
            </div>
          </form>
          <div className="flex flex-wrap gap-xs">
            {labels.chips.map((chip, index) => (
              <Button
                key={chip}
                onClick={() => chooseChip(index)}
                size="sm"
                type="button"
                variant="ghost"
              >
                {chip}
              </Button>
            ))}
          </div>
          {suggested && suggested.length > 0 && (
            <section aria-label={labels.suggested} className="grid gap-xs">
              <h2 className="text-sm font-medium">{labels.suggested}</h2>
              <ul className="flex flex-wrap gap-sm">
                {suggested.map((starter) => (
                  <li className="min-w-0" key={starter.id}>
                    <Button href={designHref(sitesPath, starter)} size="sm" variant="outline">
                      {headline(starter)}
                      <span className="sr-only">{labels.use}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {suggested && suggested.length === 0 && (
            <p className="text-sm text-muted-foreground" role="status">
              {labels.suggestNone}
            </p>
          )}
        </section>

        <form
          action={submitBlank}
          className="grid gap-sm rounded-xl border border-border bg-card p-lg sm:grid-cols-[1fr_auto] sm:items-end"
        >
          <input name="requestId" type="hidden" value={requestId} />
          <input name="editor" type="hidden" value="simple" />
          <TextField
            defaultValue={blank.title}
            error={blank.error ? labels.blankError : undefined}
            helperText={labels.blankHelp}
            label={labels.blankLabel}
            maxLength={120}
            name="title"
            placeholder={labels.blankPlaceholder}
            required
          />
          <Button disabled={pending} type="submit">
            {labels.blankSubmit}
          </Button>
        </form>

        <section className="grid gap-md">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <h2 className="text-2xl font-semibold">{labels.designsTitle}</h2>
            <Button href={base} variant="link">
              {labels.seeAll}
            </Button>
          </div>
          <fieldset className="m-0 flex flex-wrap gap-xs border-0 p-0">
            <legend className="sr-only">{labels.categoryLabel}</legend>
            {[labels.categoryAll, ...categories].map((item) => {
              const value = item === labels.categoryAll ? "All" : item;
              const active = category === value;
              return (
                <Button
                  aria-pressed={active}
                  key={item}
                  onClick={() => setCategory(value)}
                  size="sm"
                  type="button"
                  variant={active ? "primary" : "ghost"}
                >
                  {item}
                </Button>
              );
            })}
          </fieldset>
          {designs.length ? (
            <ul className="grid min-w-0 gap-md grid-cols-[minmax(0,1fr)] sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))]">
              {designs.map((starter) => (
                <li className="min-w-0" key={starter.id}>
                  <CatalogItemCard
                    className="h-full gap-md p-md text-left [&>div:last-child]:mt-auto"
                    kind="template"
                    kindLabel={starter.category ?? "Basics"}
                    preview={<StarterPreview size="card" starter={starter} />}
                    primaryAction={{ href: designHref(sitesPath, starter), label: labels.use }}
                    secondaryAction={{
                      href: previewHref(sitesPath, starter),
                      label: labels.preview,
                    }}
                    summary={designName(starter) === starter.label ? undefined : starter.label}
                    title={designName(starter)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground" role="status">
              {labels.noMatch}
            </p>
          )}
        </section>

        <Button className="w-fit" href={sitesPath} variant="link">
          <ArrowLeft />
          {labels.back}
        </Button>
      </div>
    </StudioPage>
  );
}
