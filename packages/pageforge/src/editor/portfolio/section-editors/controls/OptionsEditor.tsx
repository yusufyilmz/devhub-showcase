import { authorableSections, getSectionLayouts, type SectionOptions } from "@internal/types";
import {
  EditorField,
  editorPanelStyles,
  optionsEditorStyles,
  SectionFields,
} from "@mydevstudio/ui/portfolio/controls";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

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
            onValueChange={(alignment) =>
              change({ alignment: alignment as SectionOptions["alignment"] })
            }
            value={options.alignment ?? "left"}
          >
            {["left", "center", "right"].map((value) => (
              <SelectItem key={value} value={value}>
                {value}
              </SelectItem>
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
      {view === "map" && (
        <SectionFields variant="coordinates" {...coordinateFields(options, change)} />
      )}
    </>
  );
}

export function coordinateFields(
  options: SectionOptions,
  change: (patch: Partial<SectionOptions>) => void,
) {
  const coordinate = (key: "latitude" | "longitude") => ({
    onChange: (value: string) => change({ [key]: value === "" ? undefined : Number(value) }),
    value: options[key]?.toString() ?? "",
  });
  return { latitude: coordinate("latitude"), longitude: coordinate("longitude") };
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
        onValueChange={(value) =>
          onChange({ ...settings, kind: value === "gif" ? "gif" : "video" })
        }
        value={settings.kind}
      >
        <SelectItem value="video">Video</SelectItem>
        <SelectItem value="gif">Animated GIF</SelectItem>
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
        onValueChange={(value) =>
          onChange({
            ...settings,
            position: value === "top" || value === "bottom" ? value : "center",
          })
        }
        value={settings.position ?? "center"}
      >
        <SelectItem value="center">Center</SelectItem>
        <SelectItem value="top">Top</SelectItem>
        <SelectItem value="bottom">Bottom</SelectItem>
      </SelectField>
      <SelectField
        label="Background overlay"
        onValueChange={(value) =>
          onChange({ ...settings, overlay: value === "strong" ? "strong" : "soft" })
        }
        value={settings.overlay ?? "soft"}
      >
        <SelectItem value="soft">Soft contrast</SelectItem>
        <SelectItem value="strong">Strong contrast</SelectItem>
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
      emptyLabel="Default layout"
      label="Block layout"
      onValueChange={(value) => onChange({ layout: layouts.find(({ id }) => id === value)?.id })}
      value={section.options?.layout ?? ""}
    >
      {layouts.map(({ id, label }) => (
        <SelectItem key={id} value={id}>
          {label}
        </SelectItem>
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
      onValueChange={(value) => onChange({ columns: Number(value) as 1 | 2 | 3 | 4 })}
      value={String(options.columns ?? 3)}
    >
      {[1, 2, 3, 4].map((value) => (
        <SelectItem key={value} value={String(value)}>
          {value}
        </SelectItem>
      ))}
    </SelectField>
  );
}
