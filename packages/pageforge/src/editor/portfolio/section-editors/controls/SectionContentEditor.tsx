"use client";

import {
  authorableSections,
  type CustomSection,
  featureItemIcons,
  getSectionRenderers,
} from "@internal/types";
import {
  CollectionEditor,
  contentEditorStyles,
  EditorField,
  editorPanelStyles,
  LinesField,
} from "@mydevstudio/ui/portfolio/controls";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import { OptionsEditor } from "./OptionsEditor";
import { SourceEditor } from "./SourceEditor";
import type { ItemFieldsOptions, SectionContentEditorOptions } from "./types";

function ItemFields({ item, onChange, type, view }: ItemFieldsOptions) {
  return (
    <>
      <EditorField
        label="Item title"
        onChange={(title) => onChange({ ...item, title })}
        required
        value={item.title}
      />
      <EditorField
        hint="Plain text. Separate paragraphs with a blank line."
        label="Item details"
        multiline
        onChange={(body) => onChange({ ...item, body })}
        value={item.body}
      />
      <EditorField
        hint="Public HTTP or HTTPS URL. Shop and plan links open your external checkout or product page."
        label="Item link"
        onChange={(url) => onChange({ ...item, url })}
        type="url"
        value={item.url}
      />
      <EditorField
        label="Cover image URL"
        onChange={(imageUrl) => onChange({ ...item, imageUrl })}
        type="url"
        value={item.imageUrl ?? ""}
      />
      {type === "features" && (
        <SelectField
          emptyLabel="None"
          label="Feature icon"
          onValueChange={(value) =>
            onChange({ ...item, featureIcon: featureItemIcons.find((icon) => icon === value) })
          }
          value={item.featureIcon ?? ""}
        >
          <SelectItem value="filter">Filter</SelectItem>
          <SelectItem value="bookmark">Bookmark</SelectItem>
          <SelectItem value="link">Link</SelectItem>
        </SelectField>
      )}
      {["dashboard", "pricing", "quotes", "shop", "menu", "property", "statistics"].includes(
        view,
      ) && (
        <EditorField
          label={
            view === "quotes"
              ? "Role or attribution"
              : view === "dashboard"
                ? "Metric value"
                : "Price or value"
          }
          onChange={(value) => onChange({ ...item, value })}
          value={item.value ?? ""}
        />
      )}
      {["dashboard", "timeline", "posts", "awards", "careers"].includes(view) && (
        <EditorField
          label="Date or period"
          onChange={(period) => onChange({ ...item, period })}
          value={item.period ?? ""}
        />
      )}
      {view === "video" && (
        <EditorField
          hint="Optional WebVTT captions for direct MP4, WebM or Ogg video files."
          label="Video captions URL"
          onChange={(captionsUrl) => onChange({ ...item, captionsUrl })}
          type="url"
          value={item.captionsUrl ?? ""}
        />
      )}
      <LinesField
        label="Features or bullet points"
        onChange={(details) => onChange({ ...item, details: details.filter(Boolean) })}
        value={item.details ?? []}
      />
      {view === "steps" && (
        <EditorField
          label="Code example"
          multiline
          onChange={(code) => onChange({ ...item, code })}
          value={item.code ?? ""}
        />
      )}
    </>
  );
}

function ServiceLayoutFields({
  item,
  layout,
  onChange,
}: Pick<ItemFieldsOptions, "item" | "onChange"> & {
  layout: NonNullable<CustomSection["options"]>["layout"];
}) {
  if (layout === "services-packages") {
    return (
      <EditorField
        label="Package price"
        onChange={(value) => onChange({ ...item, value })}
        value={item.value ?? ""}
      />
    );
  }
  if (layout === "services-index") {
    return (
      <EditorField
        label="Service category"
        onChange={(period) => onChange({ ...item, period })}
        value={item.period ?? ""}
      />
    );
  }
  return null;
}

export function SectionContentEditor({
  section,
  type,
  onChange,
  sourceItems,
}: SectionContentEditorOptions) {
  const definition = authorableSections[type];
  return (
    <div className={contentEditorStyles.element1}>
      <OptionsEditor onChange={onChange} section={section} type={type} />
      {!section.options?.layout && (
        <fieldset className={editorPanelStyles.panel}>
          <legend className={editorPanelStyles.legend}>Layout</legend>
          <SelectField
            label="Section display"
            onValueChange={(renderer) =>
              onChange({
                ...section,
                renderer: renderer as CustomSection["renderer"],
              })
            }
            value={section.renderer}
          >
            {getSectionRenderers(type).map((view) => (
              <SelectItem key={view} value={view}>
                {view}
              </SelectItem>
            ))}
          </SelectField>
        </fieldset>
      )}
      <SourceEditor onChange={onChange} section={section} sourceItems={sourceItems} type={type} />
      {!section.source &&
        !["heading", "contact", "map", "toc", "newsletter"].includes(definition.view) && (
          <CollectionEditor<CustomSection["items"][number]>
            create={() => ({
              body: "",
              id: crypto.randomUUID(),
              title: "New item",
              url: "",
            })}
            getTitle={(item) => item.title}
            items={section.items}
            maxItems={30}
            onChange={(items) => onChange({ ...section, items })}
            render={(item, change) => (
              <>
                <ItemFields item={item} onChange={change} type={type} view={definition.view} />
                <ServiceLayoutFields
                  item={item}
                  layout={section.options?.layout}
                  onChange={change}
                />
              </>
            )}
            title="Section items"
          />
        )}
      {["youtube", "instagram", "pinterest", "video"].includes(type) && (
        <p>
          Use public work URLs and optional cover images. YouTube players load on visitor request;
          Instagram and Pinterest remain curated visual links.
        </p>
      )}
    </div>
  );
}
