"use client";
import { Checkbox } from "../../forms/checkbox";
import { Label } from "../../forms/label";
import { SelectField, SelectItem } from "../../forms/select";
import { fieldVisibilityStyles } from "./styles";
import type { FieldVisibilityProps } from "./types";
export function FieldVisibilityEditor<Key extends string>({
  contactFields,
  surfaces,
  visibility,
  visible,
  onVisibilityChange,
  onFieldChange,
}: FieldVisibilityProps<Key>) {
  return (
    <section
      aria-label="Output field visibility"
      className="editor-card min-w-0 rounded-xl border border-border/75 bg-card p-md editor-fields grid gap-md sm:grid-cols-2 [&>h2]:col-span-full [&>h2]:text-lg [&>h2]:font-semibold [&>p]:col-span-full [&>p]:max-w-prose [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-muted-foreground"
    >
      <h2>Choose what each output includes</h2>
      <p>
        Website and CV choices are independent. These controls hide structured contact fields;
        review any contact details you wrote in descriptions, images or other authored text
        separately.
      </p>
      {surfaces.includes("website") && (
        <>
          <SelectField
            label="Portfolio discovery"
            onValueChange={(value) => {
              if (value === "public" || value === "unlisted" || value === "password")
                onVisibilityChange(value);
            }}
            value={visibility}
          >
            <SelectItem value="public">Public · discoverable</SelectItem>
            <SelectItem value="unlisted">Unlisted · accessible by link</SelectItem>
            <SelectItem value="password">Password · verified visitors only</SelectItem>
          </SelectField>
          <p>
            Unlisted portfolios remain available to anyone with the link. They are excluded from our
            sitemap and request no search indexing. Save and explicitly publish to change the live
            setting.
          </p>
        </>
      )}
      {surfaces.includes("website") && visibility === "password" && (
        <p>
          Set the password when reviewing publication. Visitors must unlock the page and CV. Visitor
          chat is unavailable in password mode. Images already hosted at public or external URLs
          remain accessible at their source.
        </p>
      )}
      {surfaces.map((surface) => (
        <fieldset
          className="grid min-w-0 gap-xs rounded-lg border border-border/60 p-sm"
          key={surface}
        >
          <legend className="px-1 text-sm font-semibold">
            {surface === "website" ? "Website contact details" : "CV contact details"}
          </legend>
          {contactFields.map((key) => (
            <Label className={fieldVisibilityStyles.checkbox} key={key}>
              <Checkbox
                checked={visible(surface, key)}
                onCheckedChange={(checked) => onFieldChange(surface, key, checked === true)}
              />
              Include {key} on {surface}
            </Label>
          ))}
        </fieldset>
      ))}
    </section>
  );
}
