import type { z } from "zod";

import type { pageForgeSiteSchema } from "@shared/types";

type PageForgeSite = z.output<typeof pageForgeSiteSchema>;

import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";

const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

export function ReviewDraft({
  result,
  apply,
}: {
  result: {
    draft: PageForgeSite;
    warnings: readonly string[];
    mode: string;
    requestId: string;
    digest: string;
    raw?: string;
    fields: readonly string[];
  };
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
