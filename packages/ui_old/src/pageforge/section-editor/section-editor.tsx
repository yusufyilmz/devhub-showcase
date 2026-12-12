"use client";

import {
  type PageForgePlacement,
  type PageForgeSection,
  pageForgeSectionRegistry,
} from "@shared/types";

import { Input } from "../../forms/input/input";
import { Label } from "../../forms/label/label";
import { NativeSelect } from "../../forms/native-select/native-select";
import { Textarea } from "../../forms/textarea/textarea";
import { PageForgeListEditor } from "../list/list-editor";
import { PageForgeMenuEditor } from "../menu/menu-editor";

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
      <Label className="grid gap-xs">
        Heading
        <Input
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
      </Label>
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
          <Label className="grid gap-xs">
            Link label
            <Input
              maxLength={120}
              onChange={(event) => update({ ...section, label: event.currentTarget.value })}
              value={section.label}
            />
          </Label>
          <Label className="grid gap-xs">
            Destination
            <NativeSelect
              onChange={(event) =>
                update({
                  ...section,
                  destination:
                    event.currentTarget.value === "page"
                      ? { pageId: pages[0]?.id ?? "", type: "page" }
                      : { type: "external", url: "" },
                })
              }
              value={section.destination.type}
            >
              <option value="external">HTTPS link</option>
              <option disabled={!pages.length} value="page">
                Site page
              </option>
            </NativeSelect>
          </Label>
          {section.destination.type === "page" ? (
            <Label className="grid gap-xs">
              Site page
              <NativeSelect
                onChange={(event) =>
                  update({
                    ...section,
                    destination: { pageId: event.currentTarget.value, type: "page" },
                  })
                }
                value={section.destination.pageId}
              >
                <option disabled value="">
                  Select a page
                </option>
                {pages.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </NativeSelect>
            </Label>
          ) : (
            <Label className="grid gap-xs">
              HTTPS URL
              <Input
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
            </Label>
          )}
        </>
      )}
      {section.kind === "list" && (
        <PageForgeListEditor
          onChange={(next) => update(next)}
          section={section}
          variant={presentation.variant}
        />
      )}
      {section.kind === "text" && section.menu && (
        <PageForgeMenuEditor
          menu={section.menu}
          onChange={(menu) => update({ ...section, menu })}
        />
      )}
      <Label className="grid gap-xs">
        Variant
        <NativeSelect
          onChange={(event) => {
            const variant = variants.find((value) => value === event.currentTarget.value);
            if (variant) onChange(section, { ...presentation, variant });
          }}
          value={presentation.variant}
        >
          {variants.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </NativeSelect>
      </Label>
    </fieldset>
  );
}
