import "./editor-controls.css";

import { authorableSections, getSectionLayouts, type SectionOptions } from "@shared/types";

import { EditorField, SelectField } from "../../PortfolioFields";
import { editorPanelStyles, optionsEditorStyles } from "./styles";
import type { OptionsEditorOptions } from "./types";

export function OptionsEditor({ section, type, onChange }: OptionsEditorOptions) {
  const { name, view } = authorableSections[type];
  const options = section.options ?? {};
  const cinematic = type === "hero" && options.layout === "hero-cinematic";
  const change = (patch: Partial<SectionOptions>) =>
    onChange({ ...section, options: { ...options, ...patch } });
  return (
    <fieldset className={editorPanelStyles.panel}>
      <legend className={editorPanelStyles.legend}>{name} settings</legend>
      <p className={editorPanelStyles.description}>
        Set the description and presentation for this section.
      </p>
      <div className={optionsEditorStyles.element1}>
        <EditorField
          label="Section description"
          multiline
          onChange={(description) => change({ description })}
          value={options.description ?? ""}
        />
        <SectionLayoutField onChange={change} section={section} type={type} />
        {!cinematic && (
          <SelectField
            label="Text alignment"
            onChange={(alignment) =>
              change({ alignment: alignment as SectionOptions["alignment"] })
            }
            value={options.alignment ?? "left"}
          >
            {["left", "center", "right"].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </SelectField>
        )}
        <SectionColumnsField onChange={change} options={options} />
        {cinematic && (
          <HeroBackgroundFields
            background={options.background}
            onChange={(background) => change({ background })}
          />
        )}
        <SectionViewFields
          change={change}
          cinematic={cinematic}
          options={options}
          type={type}
          view={view}
        />
      </div>
    </fieldset>
  );
}

function SectionViewFields({
  change,
  cinematic,
  options,
  type,
  view,
}: {
  change: (patch: Partial<SectionOptions>) => void;
  cinematic: boolean;
  options: SectionOptions;
  type: OptionsEditorOptions["type"];
  view: string;
}) {
  return (
    <>
      {view === "hero" && !cinematic && (
        <EditorField
          label="Hero image URL"
          onChange={(mediaUrl) => change({ mediaUrl })}
          type="url"
          value={options.mediaUrl ?? ""}
        />
      )}
      {view === "contact" && (
        <EditorField
          hint="The contact form opens the visitor’s email app. No message is sent by this website."
          label="Recipient email"
          onChange={(email) => change({ email })}
          required
          type="email"
          value={options.email ?? ""}
        />
      )}
      {["hero", "cta"].includes(type) && (
        <EditorField
          hint="A public URL for the optional call-to-action button."
          label="Action URL"
          onChange={(actionUrl) => change({ actionUrl })}
          type="url"
          value={options.actionUrl ?? ""}
        />
      )}
      {view === "newsletter" && (
        <EditorField
          hint="Your existing newsletter subscription page. No mailing list is created here."
          label="Subscription page URL"
          onChange={(actionUrl) => change({ actionUrl })}
          required
          type="url"
          value={options.actionUrl ?? ""}
        />
      )}
      {view === "map" && <MapCoordinateFields change={change} options={options} />}
    </>
  );
}

function toCoordinate(value: string) {
  return value === "" ? undefined : Number(value);
}

function MapCoordinateFields({
  change,
  options,
}: {
  change: (patch: Partial<SectionOptions>) => void;
  options: SectionOptions;
}) {
  return (
    <>
      <EditorField
        label="Latitude"
        onChange={(value) => change({ latitude: toCoordinate(value) })}
        type="number"
        value={options.latitude?.toString() ?? ""}
      />
      <EditorField
        label="Longitude"
        onChange={(value) => change({ longitude: toCoordinate(value) })}
        type="number"
        value={options.longitude?.toString() ?? ""}
      />
    </>
  );
}

function HeroBackgroundFields({
  background,
  onChange,
}: {
  background: SectionOptions["background"];
  onChange: (background: NonNullable<SectionOptions["background"]>) => void;
}) {
  const settings: NonNullable<SectionOptions["background"]> = background ?? {
    kind: "video",
    url: "",
  };
  return (
    <>
      <SelectField
        label="Background type"
        onChange={(value) => onChange({ ...settings, kind: value === "gif" ? "gif" : "video" })}
        value={settings.kind}
      >
        <option value="video">Video</option>
        <option value="gif">Animated GIF</option>
      </SelectField>
      <EditorField
        hint="Use a direct public video or GIF file URL. Leave empty to show the still image or solid background."
        label="Background media URL"
        onChange={(url) => onChange({ ...settings, url })}
        type="url"
        value={settings.url}
      />
      <EditorField
        hint="Optional still image shown while paused, loading or unavailable."
        label="Background poster URL"
        onChange={(poster) => onChange({ ...settings, poster })}
        type="url"
        value={settings.poster ?? ""}
      />
      <SelectField
        label="Background position"
        onChange={(value) =>
          onChange({
            ...settings,
            position: value === "top" || value === "bottom" ? value : "center",
          })
        }
        value={settings.position ?? "center"}
      >
        <option value="center">Center</option>
        <option value="top">Top</option>
        <option value="bottom">Bottom</option>
      </SelectField>
      <SelectField
        label="Background overlay"
        onChange={(value) =>
          onChange({ ...settings, overlay: value === "strong" ? "strong" : "soft" })
        }
        value={settings.overlay ?? "soft"}
      >
        <option value="soft">Soft contrast</option>
        <option value="strong">Strong contrast</option>
      </SelectField>
    </>
  );
}

function SectionLayoutField({
  onChange,
  section,
  type,
}: Pick<OptionsEditorOptions, "section" | "type"> & {
  onChange: (patch: Partial<SectionOptions>) => void;
}) {
  const layouts = getSectionLayouts(type);
  if (!layouts.length) return null;
  return (
    <SelectField
      label="Block layout"
      onChange={(value) => onChange({ layout: layouts.find(({ id }) => id === value)?.id })}
      value={section.options?.layout ?? ""}
    >
      <option value="">Default layout</option>
      {layouts.map(({ id, label }) => (
        <option key={id} value={id}>
          {label}
        </option>
      ))}
    </SelectField>
  );
}

function SectionColumnsField({
  options,
  onChange,
}: {
  options: SectionOptions;
  onChange: (patch: Partial<SectionOptions>) => void;
}) {
  if (options.layout) return null;
  return (
    <SelectField
      label="Columns"
      onChange={(value) => onChange({ columns: Number(value) as 1 | 2 | 3 | 4 })}
      value={String(options.columns ?? 3)}
    >
      {[1, 2, 3, 4].map((value) => (
        <option key={value}>{value}</option>
      ))}
    </SelectField>
  );
}
