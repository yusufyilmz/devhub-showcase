"use client";

import type { SectionOptions } from "@shared/types";

import { SectionContentEditor } from "../../../editors/content-editor";
import { editorPanelStyles } from "../../../editors/styles";
import { EditorField } from "../../../forms";
import type { SectionEditorProps } from "../../types";

export function ContactInfoSectionEditor(props: SectionEditorProps) {
  return (
    <>
      <SectionContentEditor {...props} type="contact-info" />
      {props.section.options?.layout === "contact-location-hours" && (
        <LocationHoursFields {...props} />
      )}
    </>
  );
}

function LocationHoursFields({ section, onChange }: SectionEditorProps) {
  const [place, ...hours] = section.items;
  const options = section.options ?? {};
  const changeOptions = (patch: Partial<SectionOptions>) =>
    onChange({ ...section, options: { ...options, ...patch } });
  const [placeNote = "", hoursNote = "", ...extraNotes] = place?.details ?? [];

  return (
    <fieldset className={editorPanelStyles.panel}>
      <legend className={editorPanelStyles.legend}>Location and opening hours</legend>
      <p className={editorPanelStyles.description}>
        Put the location name and address in the first item. Use each remaining item for a day or
        range of days and its hours.
      </p>
      <EditorField
        label="Latitude"
        onChange={(value) => changeOptions({ latitude: value === "" ? undefined : Number(value) })}
        type="number"
        value={options.latitude?.toString() ?? ""}
      />
      <EditorField
        label="Longitude"
        onChange={(value) => changeOptions({ longitude: value === "" ? undefined : Number(value) })}
        type="number"
        value={options.longitude?.toString() ?? ""}
      />
      <EditorField
        label="Directions link"
        onChange={(actionUrl) => changeOptions({ actionUrl })}
        type="url"
        value={options.actionUrl ?? ""}
      />
      {place && (
        <>
          <EditorField
            label="Map label"
            onChange={(value) => onChange({ ...section, items: [{ ...place, value }, ...hours] })}
            value={place.value ?? ""}
          />
          <EditorField
            label="Location note"
            onChange={(value) =>
              onChange({
                ...section,
                items: [{ ...place, details: [value, hoursNote, ...extraNotes] }, ...hours],
              })
            }
            value={placeNote}
          />
          <EditorField
            label="Time zone"
            onChange={(period) => onChange({ ...section, items: [{ ...place, period }, ...hours] })}
            value={place.period ?? ""}
          />
          <EditorField
            label="Opening hours note"
            onChange={(value) =>
              onChange({
                ...section,
                items: [{ ...place, details: [placeNote, value, ...extraNotes] }, ...hours],
              })
            }
            value={hoursNote}
          />
        </>
      )}
    </fieldset>
  );
}
