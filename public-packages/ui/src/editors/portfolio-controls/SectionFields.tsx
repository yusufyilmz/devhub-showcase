"use client";

import { EditorField } from "./PortfolioFields";
import { editorPanelStyles } from "./styles";
import type { EditorFieldProps } from "./types";

type Field = Pick<EditorFieldProps, "value" | "onChange">;
type Coordinates = { latitude: Field; longitude: Field };

export type SectionFieldsProps =
  | { variant: "pull-quote" }
  | { variant: "caption"; caption: Field }
  | { variant: "certifications"; entries: readonly (Field & { id: string; title: string })[] }
  | ({ variant: "coordinates" } & Coordinates)
  | ({
      variant: "location-hours";
      directions: Field;
      location?: { label: Field; note: Field; timeZone: Field; hoursNote: Field };
    } & Coordinates);

export function SectionFields(props: SectionFieldsProps) {
  switch (props.variant) {
    case "pull-quote":
      return (
        <p className="text-sm text-muted-foreground">
          Add the passage first and use the second item for the pull quote.
        </p>
      );
    case "caption":
      return (
        <EditorField
          {...props.caption}
          hint="Appears below the first item’s cover image."
          label="Featured work caption"
        />
      );
    case "certifications":
      return (
        <fieldset className={editorPanelStyles.panel}>
          <legend className={editorPanelStyles.legend}>Certification and license details</legend>
          <p className={editorPanelStyles.description}>
            Enter each issuer in Item details, the issue date in Date or period, and optional
            credential references in Features or bullet points.
          </p>
          {props.entries.map(({ id, title, ...field }) => (
            <EditorField {...field} key={id} label={`Expiry or renewal for ${title}`} />
          ))}
        </fieldset>
      );
    case "coordinates":
      return (
        <>
          <EditorField {...props.latitude} label="Latitude" type="number" />
          <EditorField {...props.longitude} label="Longitude" type="number" />
        </>
      );
    case "location-hours":
      return (
        <fieldset className={editorPanelStyles.panel}>
          <legend className={editorPanelStyles.legend}>Location and opening hours</legend>
          <p className={editorPanelStyles.description}>
            Put the location name and address in the first item. Use each remaining item for a day
            or range of days and its hours.
          </p>
          <SectionFields
            latitude={props.latitude}
            longitude={props.longitude}
            variant="coordinates"
          />
          <EditorField {...props.directions} label="Directions link" type="url" />
          {props.location && (
            <>
              <EditorField {...props.location.label} label="Map label" />
              <EditorField {...props.location.note} label="Location note" />
              <EditorField {...props.location.timeZone} label="Time zone" />
              <EditorField {...props.location.hoursNote} label="Opening hours note" />
            </>
          )}
        </fieldset>
      );
  }
}
