import type { PageForgeCollectionDraft } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { Textarea } from "@mydevstudio/ui/textarea";

type Entry = PageForgeCollectionDraft["entries"][number];

type Save = (form: FormData) => Promise<void>;

export const statuses = {
  draft: "Draft",
  published: "Include in next release",
  withdrawn: "Withdraw on next release",
};
const field = "grid gap-xs";
const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

export function SlugInput({ value }: { value?: string }) {
  return (
    <Label className={field}>
      URL slug
      <Input
        defaultValue={value}
        maxLength={64}
        name="slug"
        pattern="[a-z0-9]+(-[a-z0-9]+)*"
        readOnly={!!value}
        required
      />
    </Label>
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
    <form action={save} className={panel} key={entry?.slug ?? "new"}>
      <h2 className="text-xl font-semibold">{entry ? "Edit entry" : "New entry"}</h2>
      <Input name="revision" type="hidden" value={entry?.revision ?? 0} />
      <SlugInput value={entry?.slug} />
      <Label className={field}>
        Entry title
        <Input defaultValue={entry?.title} maxLength={120} name="title" required />
      </Label>
      <Label className={field}>
        Summary
        <Textarea defaultValue={entry?.summary} maxLength={400} name="summary" rows={2} />
      </Label>
      <Label className={field}>
        Body
        <Textarea defaultValue={entry?.body} maxLength={12000} name="body" rows={8} />
      </Label>
      <Label className={field}>
        Tags, separated by commas
        <Input defaultValue={entry?.tags.join(", ")} maxLength={330} name="tags" />
      </Label>
      {collection.kind === "post" ? (
        <Label className={field}>
          Byline
          <Input defaultValue={entry?.byline} maxLength={120} name="byline" />
        </Label>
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
            <Label className={field}>
              Price
              <Input
                defaultValue={entry?.price?.amount}
                max={1_000_000_000}
                min={0}
                name="amount"
                step="0.01"
                type="number"
              />
            </Label>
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
        <Label className={field}>
          Location
          <Input defaultValue={entry?.location} maxLength={120} name="location" />
        </Label>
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
