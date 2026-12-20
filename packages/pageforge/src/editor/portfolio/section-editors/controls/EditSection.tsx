"use client";

import type { SectionOptions } from "@internal/types";
import { SectionFields, type SectionFieldsProps } from "@mydevstudio/ui/portfolio/controls";

import type { SectionEditorProps } from "../types";
import { coordinateFields } from "./OptionsEditor";
import { SectionContentEditor } from "./SectionContentEditor";

function locationFields({ section, onChange }: SectionEditorProps): SectionFieldsProps {
  const [place, ...hours] = section.items;
  const [placeNote = "", hoursNote = "", ...extraNotes] = place?.details ?? [];
  const options = section.options ?? {};
  const changeOptions = (patch: Partial<SectionOptions>) =>
    onChange({ ...section, options: { ...options, ...patch } });
  const changePlace = (
    patch: Partial<Pick<NonNullable<typeof place>, "value" | "period" | "details">>,
  ) => {
    if (place) onChange({ ...section, items: [{ ...place, ...patch }, ...hours] });
  };
  return {
    variant: "location-hours",
    ...coordinateFields(options, changeOptions),
    directions: {
      onChange: (actionUrl) => changeOptions({ actionUrl }),
      value: options.actionUrl ?? "",
    },
    location: place && {
      hoursNote: {
        onChange: (value) => changePlace({ details: [placeNote, value, ...extraNotes] }),
        value: hoursNote,
      },
      label: { onChange: (value) => changePlace({ value }), value: place.value ?? "" },
      note: {
        onChange: (value) => changePlace({ details: [value, hoursNote, ...extraNotes] }),
        value: placeNote,
      },
      timeZone: { onChange: (period) => changePlace({ period }), value: place.period ?? "" },
    },
  };
}

export function EditSection(props: SectionEditorProps) {
  const { section, onChange } = props;
  const type = section.sectionType;
  if (type === undefined) throw new Error("Choose a registered section type");
  const layout = section.options?.layout;
  const [lead, ...details] = section.items;
  return (
    <>
      {type === "text" && layout === "text-pull-quote" && <SectionFields variant="pull-quote" />}
      <SectionContentEditor {...props} type={type} />
      {type === "about" && layout === "about-editorial" && !section.source && lead && (
        <SectionFields
          caption={{
            onChange: (value) => onChange({ ...section, items: [{ ...lead, value }, ...details] }),
            value: lead.value ?? "",
          }}
          variant="caption"
        />
      )}
      {type === "awards" && layout === "awards-certifications" && (
        <SectionFields
          entries={section.items.map(({ id, title, value }) => ({
            id,
            onChange: (next) =>
              onChange({
                ...section,
                items: section.items.map((item) =>
                  item.id === id ? { ...item, value: next } : item,
                ),
              }),
            title,
            value: value ?? "",
          }))}
          variant="certifications"
        />
      )}
      {type === "contact-info" && layout === "contact-location-hours" && (
        <SectionFields {...locationFields(props)} />
      )}
    </>
  );
}
