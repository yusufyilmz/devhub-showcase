"use client";

import {
  type PageForgePlacement,
  type PageForgeSection,
  pageForgeSectionRegistry,
} from "@internal/types";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { TextField } from "@mydevstudio/ui/text-field";
import { Textarea } from "@mydevstudio/ui/textarea";

import { PageForgeListEditor } from "./ListEditor";
import { PageForgeMenuEditor } from "./MenuEditor";

type Presentation = PageForgePlacement["presentation"];

export function PageForgeSectionEditor({
  section,
  presentation,
  pages,
  onChange,
}: {
  section: PageForgeSection;
  presentation: Presentation;
  pages: ReadonlyArray<{ id: string; label: string }>;
  onChange: (section: PageForgeSection, presentation: Presentation) => void;
}) {
  const variants: readonly Presentation["variant"][] = pageForgeSectionRegistry[section.kind];
  const update = (next: PageForgeSection) => onChange(next, presentation);
  return (
    <fieldset className="grid gap-sm">
      <TextField
        label="Heading"
        maxLength={120}
        onChange={(event) => {
          const heading = event.currentTarget.value;
          update(
            section.kind === "hero"
              ? { ...section, heading }
              : { ...section, heading: heading || undefined },
          );
        }}
        value={section.heading ?? ""}
      />
      {section.kind !== "cta" ? (
        <Label className="grid gap-xs">
          Body
          <Textarea
            maxLength={section.kind === "text" ? 12_000 : 3000}
            onChange={(event) => update({ ...section, body: event.currentTarget.value })}
            value={section.body ?? ""}
          />
        </Label>
      ) : (
        <>
          <TextField
            label="Link label"
            maxLength={120}
            onChange={(event) => update({ ...section, label: event.currentTarget.value })}
            value={section.label}
          />
          <Label className="grid gap-xs">
            Destination
            <SelectField
              onValueChange={(choice) =>
                update({
                  ...section,
                  destination:
                    choice === "page"
                      ? { pageId: pages[0]?.id ?? "", type: "page" }
                      : { type: "external", url: "" },
                })
              }
              value={section.destination.type}
            >
              <SelectItem value="external">HTTPS link</SelectItem>
              <SelectItem disabled={!pages.length} value="page">
                Site page
              </SelectItem>
            </SelectField>
          </Label>
          {section.destination.type === "page" ? (
            <Label className="grid gap-xs">
              Site page
              <SelectField
                onValueChange={(choice) =>
                  update({
                    ...section,
                    destination: { pageId: choice, type: "page" },
                  })
                }
                placeholder="Select a page"
                value={section.destination.pageId}
              >
                {pages.map(({ id, label }) => (
                  <SelectItem key={id} value={id}>
                    {label}
                  </SelectItem>
                ))}
              </SelectField>
            </Label>
          ) : (
            <TextField
              label="HTTPS URL"
              maxLength={2000}
              onChange={(event) =>
                update({
                  ...section,
                  destination: { type: "external", url: event.currentTarget.value },
                })
              }
              type="url"
              value={section.destination.url}
            />
          )}
        </>
      )}
      {section.kind === "list" && (
        <PageForgeListEditor onChange={update} section={section} variant={presentation.variant} />
      )}
      {section.kind === "text" && section.menu && (
        <PageForgeMenuEditor
          menu={section.menu}
          onChange={(menu) => update({ ...section, menu })}
        />
      )}
      <Label className="grid gap-xs">
        Variant
        <SelectField
          onValueChange={(choice) => {
            const variant = variants.find((value) => value === choice);
            if (variant) onChange(section, { ...presentation, variant });
          }}
          value={presentation.variant}
        >
          {variants.map((value) => (
            <SelectItem key={value} value={value}>
              {value}
            </SelectItem>
          ))}
        </SelectField>
      </Label>
    </fieldset>
  );
}
