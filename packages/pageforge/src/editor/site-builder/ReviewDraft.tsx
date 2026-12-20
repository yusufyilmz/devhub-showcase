import { getMessages, type Locale } from "@internal/config/i18n";
import type { PageForgePageDraft, PageForgeTransferDraft } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";

import { SiteHandleField } from "../shared/SiteFields";
import { sitePanel } from "./styles";

function reviewSections(
  design: PageForgePageDraft | undefined,
  sections: PageForgePageDraft["sections"],
) {
  if (!design) return sections;
  const byId = new Map(design.sections.map((section) => [section.id, section]));
  return design.document.groups.flatMap((group) =>
    group.slots.flatMap((slot) =>
      slot.placements.flatMap(({ sectionId }) => byId.get(sectionId) ?? []),
    ),
  );
}

// Keep imported links inert until the owner confirms the draft.
const readable = new Set([
  "title",
  "alt",
  "heading",
  "body",
  "answer",
  "question",
  "label",
  "url",
  "description",
  "supportingText",
  "caption",
  "value",
  "meta",
  "eyebrow",
  "accent",
  "youtubeId",
]);
function reviewText(value: unknown): string[] {
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, item]) =>
    typeof item === "string" && readable.has(key) ? [item] : reviewText(item),
  );
}

function ReviewResources({ draft }: { draft: PageForgeTransferDraft }) {
  if (!draft.resources) return null;
  const { assets, collections } = draft.resources;
  const pages = new Map(draft.pages.map((page) => [page.id, page.document.title]));
  return (
    <section aria-label="Images and collections" className="grid gap-sm">
      {assets.length > 0 && (
        <div>
          <h3 className="font-medium">Images awaiting approval ({assets.length})</h3>
          <ul className="list-inside list-disc text-sm wrap-break-word">
            {assets.map((asset) => (
              <li key={asset.id}>{asset.label}</li>
            ))}
          </ul>
        </div>
      )}
      {collections.length > 0 && (
        <h3 className="font-medium">Collections ({collections.length})</h3>
      )}
      {collections.map((collection) => (
        <details
          className="min-w-0 rounded-md border border-border p-md wrap-break-word"
          key={collection.slug}
        >
          <summary className="cursor-pointer font-medium">
            {collection.title} · {collection.entries.length}{" "}
            {collection.entries.length === 1 ? "entry" : "entries"}
          </summary>
          <p className="mt-sm text-sm text-muted-foreground">
            Linked pages · {collection.pageIds.map((id) => pages.get(id)).join(", ") || "None"}
          </p>
          {collection.entries.map((entry) => (
            <div
              className="mt-sm grid gap-xs border-t border-border pt-sm text-sm"
              key={entry.slug}
            >
              <h4 className="font-medium">
                {entry.title} · {entry.status}
              </h4>
              <p>
                {[
                  entry.byline,
                  entry.location,
                  entry.availability,
                  entry.price && `${entry.price.amount} ${entry.price.currency}`,
                  ...entry.tags,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="whitespace-pre-wrap">
                {[entry.summary, entry.body].filter(Boolean).join("\n")}
              </p>
            </div>
          ))}
        </details>
      ))}
    </section>
  );
}

export function ReviewDraft({
  result,
  locale = "en",
  apply,
}: {
  result: {
    draft: PageForgeTransferDraft;
    warnings: readonly string[];
    mode: string;
    requestId: string;
    digest: string;
    raw?: string;
    fields: readonly string[];
  };
  locale?: Locale;
  apply: (form: FormData) => Promise<void>;
}) {
  const labels = getMessages(locale).studio.sites;
  return (
    <section aria-label="Reviewed draft" className={sitePanel}>
      <h2 className="text-xl font-semibold">Review {result.draft.settings.title}</h2>
      <ul className="list-inside list-disc text-sm text-muted-foreground">
        {result.warnings.map((warning) => (
          <li key={warning}>{warning}</li>
        ))}
      </ul>
      <ReviewResources draft={result.draft} />
      {result.draft.pages.map(({ id, document, sections, slug, design }) => (
        <details
          className="min-w-0 rounded-md border border-border p-md"
          key={id}
          open={id === result.draft.settings.homePageId}
        >
          <summary className="cursor-pointer font-medium">
            {document.title} · {slug}
          </summary>
          {reviewSections(design, sections).map(({ document: section, id: sectionId }) =>
            section.kind === "composition" ? (
              <details className="mt-sm wrap-break-word" key={sectionId}>
                <summary className="cursor-pointer font-medium">
                  {section.header?.title ?? section.name ?? "Section"} · Review content and links
                </summary>
                <p className="text-sm whitespace-pre-wrap">{reviewText(section).join("\n")}</p>
              </details>
            ) : (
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
                {section.kind === "list" && (
                  <p className="whitespace-pre-wrap">{reviewText(section.items).join("\n")}</p>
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
            ),
          )}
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
        <p>
          {labels.destination} · {result.draft.settings.title}
        </p>
        <p className="text-sm text-muted-foreground" id="import-handle-tip">
          {labels.optional}
        </p>
        <SiteHandleField
          aria-describedby="import-handle-tip"
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          required={false}
        />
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
