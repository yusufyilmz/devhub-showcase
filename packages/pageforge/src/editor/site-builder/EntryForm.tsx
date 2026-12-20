import type { PageForgeCollectionDraft } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { TextField } from "@mydevstudio/ui/text-field";

import { sitePanel } from "./styles";

type Entry = PageForgeCollectionDraft["entries"][number];

type Save = (form: FormData) => Promise<void>;

export const statuses = {
  draft: "Draft",
  published: "Include in next release",
  withdrawn: "Withdraw on next release",
};
const field = "grid gap-xs";

export function SlugInput({ value }: { value?: string }) {
  return (
    <TextField
      defaultValue={value}
      label="URL slug"
      maxLength={64}
      name="slug"
      pattern="[a-z0-9]+(-[a-z0-9]+)*"
      readOnly={!!value}
      required
    />
  );
}

export function EntryForm({
  collection,
  entry,
  save,
}: {
  collection: PageForgeCollectionDraft;
  entry?: Entry;
  save: Save;
}) {
  return (
    <form action={save} className={sitePanel} key={entry?.slug ?? "new"}>
      <h2 className="text-xl font-semibold">{entry ? "Edit entry" : "New entry"}</h2>
      <Input name="revision" type="hidden" value={entry?.revision ?? 0} />
      <SlugInput value={entry?.slug} />
      <TextField
        defaultValue={entry?.title}
        label="Entry title"
        maxLength={120}
        name="title"
        required
      />
      <TextField
        defaultValue={entry?.summary}
        label="Summary"
        maxLength={400}
        name="summary"
        rows={2}
        textarea
      />
      <TextField
        defaultValue={entry?.body}
        label="Body"
        maxLength={12000}
        name="body"
        rows={8}
        textarea
      />
      <TextField
        defaultValue={entry?.tags.join(", ")}
        label="Tags, separated by commas"
        maxLength={330}
        name="tags"
      />
      {collection.kind === "post" ? (
        <TextField defaultValue={entry?.byline} label="Byline" maxLength={120} name="byline" />
      ) : (
        <>
          <Label className={field}>
            Availability
            <SelectField defaultValue={entry?.availability ?? "inquiry"} name="availability">
              <SelectItem value="inquiry">On inquiry</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="unavailable">Unavailable</SelectItem>
            </SelectField>
          </Label>
          <div className="grid gap-md sm:grid-cols-2">
            <TextField
              defaultValue={entry?.price?.amount}
              label="Price"
              max={1_000_000_000}
              min={0}
              name="amount"
              step="0.01"
              type="number"
            />
            <Label className={field}>
              Currency
              <SelectField defaultValue={entry?.price?.currency ?? "EUR"} name="currency">
                <SelectItem value="EUR">EUR</SelectItem>
                <SelectItem value="GBP">GBP</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="TRY">TRY</SelectItem>
              </SelectField>
            </Label>
          </div>
        </>
      )}
      {collection.kind === "property" && (
        <TextField
          defaultValue={entry?.location}
          label="Location"
          maxLength={120}
          name="location"
        />
      )}
      <Label className={field}>
        Release status
        <SelectField defaultValue={entry?.status ?? "draft"} name="status">
          {Object.entries(statuses).map(([value, text]) => (
            <SelectItem key={value} value={value}>
              {text}
            </SelectItem>
          ))}
        </SelectField>
      </Label>
      <Button className="w-fit" type="submit">
        Save entry
      </Button>
    </form>
  );
}
