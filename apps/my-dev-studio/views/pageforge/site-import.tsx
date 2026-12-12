"use client";

import { useActionState } from "react";

import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { StudioButton } from "@shared/ui_old/studio-button";

import { sitesPath } from "@/services/pageforge/builder-paths";
import type { TransferReview } from "@/services/pageforge/transfer-source";

const labels = {
  headline: "Headline",
  intro: "Summary and About",
  name: "Name",
  projects: "Website projects",
};
const errors = {
  capacity: "The copy exceeds your current site or page limit.",
  changed: "The source changed or the review expired. Review the latest content to continue.",
  duplicate: "That site handle is already taken.",
  invalid: "Check the reviewed file, handle and confirmation.",
  paused: "Site creation is temporarily paused.",
};
const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

function ReviewDraft({
  result,
  apply,
}: {
  result: Exclude<TransferReview, { error: string }>;
  apply: (form: FormData) => Promise<void>;
}) {
  return (
    <section aria-label="Reviewed draft" className={panel}>
      <h2 className="text-xl font-semibold">Review {result.draft.settings.title}</h2>
      <ul className="list-inside list-disc text-sm text-muted-foreground">
        {result.warnings.map((warning) => (
          <li key={warning}>{warning}</li>
        ))}
      </ul>
      {result.draft.pages.map(({ id, document, sections, slug }) => (
        <details
          className="min-w-0 rounded-md border border-border p-md"
          key={id}
          open={id === result.draft.settings.homePageId}
        >
          <summary className="cursor-pointer font-medium">
            {document.title} · {slug}
          </summary>
          {sections.map(({ document: section, id: sectionId }) => (
            <div className="mt-sm grid gap-xs wrap-break-word" key={sectionId}>
              <h3 className="font-medium">
                {section.kind === "cta" ? section.label : (section.heading ?? "Text")}
              </h3>
              {section.kind === "cta" && section.destination.type === "external" && (
                <p>{section.destination.url}</p>
              )}
              {section.kind !== "cta" && section.body && (
                <p className="whitespace-pre-wrap">{section.body}</p>
              )}
              {section.kind === "text" && section.menu && (
                <ul className="list-inside list-disc">
                  {section.menu.categories.map((category, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: imported categories can repeat names.
                    <li key={index}>
                      {category.name} · {category.items.map(({ name }) => name).join(", ")}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </details>
      ))}
      <form action={apply} className="grid max-w-md gap-md">
        <input name="mode" type="hidden" value={result.mode} />
        <input name="digest" type="hidden" value={result.digest} />
        <input name="requestId" type="hidden" value={result.requestId} />
        {result.raw !== undefined && <input name="raw" type="hidden" value={result.raw} />}
        {result.fields.map((field) => (
          <input key={field} name="field" type="hidden" value={field} />
        ))}
        <Label className="grid gap-xs">
          Site handle
          <Input
            maxLength={50}
            minLength={3}
            name="handle"
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            required
          />
        </Label>
        <Label className="flex items-center gap-sm">
          <input name="confirmed" required type="checkbox" value="yes" />
          Copy the reviewed content into a new private draft
        </Label>
        <Button className="w-fit" type="submit">
          Create reviewed draft
        </Button>
      </form>
    </section>
  );
}

export function SiteImportView({
  apply,
  error,
  review,
}: {
  apply: (form: FormData) => Promise<void>;
  error?: string;
  review: (previous: TransferReview | null, form: FormData) => Promise<TransferReview>;
}) {
  const [result, action, pending] = useActionState(review, null);
  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <StudioButton href={sitesPath} variant="link">
          All sites
        </StudioButton>
        <h1 className="text-3xl font-semibold">Import a site</h1>
      </div>
      {error && Object.hasOwn(errors, error) && (
        <p role="alert">{errors[error as keyof typeof errors]}</p>
      )}
      {result && "error" in result && <p role="alert">{result.error}</p>}
      {result && !("error" in result) && <ReviewDraft apply={apply} result={result} />}
      <div className="grid items-start gap-md sm:grid-cols-2">
        <section className={panel}>
          <h2 className="text-xl font-semibold">Your portfolio</h2>
          <form action={action}>
            <input name="mode" type="hidden" value="published" />
            <Button disabled={pending} type="submit">
              Review published portfolio
            </Button>
          </form>
          <form action={action} className="grid gap-sm border-t border-border pt-md">
            <input name="mode" type="hidden" value="draft" />
            <fieldset className="grid gap-xs">
              <legend className="mb-xs font-medium">Choose fields from your private draft</legend>
              {Object.entries(labels).map(([field, label]) => (
                <Label className="flex items-center gap-sm" key={field}>
                  <input name="field" type="checkbox" value={field} />
                  {label}
                </Label>
              ))}
            </fieldset>
            <Button className="w-fit" disabled={pending} type="submit" variant="outline">
              Review selected draft fields
            </Button>
          </form>
        </section>
        <section className={panel}>
          <h2 className="text-xl font-semibold">PageForge file</h2>
          <form action={action} className="grid gap-md">
            <input name="mode" type="hidden" value="file" />
            <Label className="grid gap-xs">
              JSON file
              <Input accept="application/json,.json" name="file" required type="file" />
            </Label>
            <Button className="w-fit" disabled={pending} type="submit">
              Review file
            </Button>
          </form>
        </section>
      </div>
    </main>
  );
}
