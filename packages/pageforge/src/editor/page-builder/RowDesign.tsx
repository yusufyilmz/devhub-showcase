"use client";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgePageDraft as Page, PageForgeAsset } from "@internal/types/page";
import { SelectField, SelectItem } from "@mystudio/ui/select";

import { sectionName } from "../../document/pages/editor";
import { AssetField, Choice, StylePicker } from "../shared/DesignFields";
import { DeviceVisibility } from "../shared/DeviceVisibility";
import type { Update } from "./PagePanels";

type Row = Page["document"]["groups"][number];
type Placement = Row["slots"][number]["placements"][number];

const widths = ["contained", "reading", "bleed"] as const;
const spacing = ["none", "tight", "normal", "roomy"] as const;
type Labels = ReturnType<typeof useMessages>["studio"]["rowDesign"];

function Setting<T extends keyof Labels>({
  label,
  options,
  value,
  choose,
}: {
  label: string;
  options: readonly T[];
  value: T;
  choose: (value: T) => void;
}) {
  const labels = useMessages().studio.rowDesign;
  return (
    <Choice
      choices={options}
      label={label}
      labels={labels}
      size="sm"
      value={value}
      write={(next) => {
        const selected = options.find((option) => option === next);
        if (selected) choose(selected);
      }}
    />
  );
}

type Background = Pick<
  Row,
  | "backgroundAssetId"
  | "backgroundMotion"
  | "backgroundCrop"
  | "backgroundPosition"
  | "backgroundOverlay"
>;

function BackgroundFields({
  assets,
  current,
  page,
  set,
}: {
  assets: PageForgeAsset[];
  current: Background;
  page?: boolean;
  set: (update: Background) => void;
}) {
  const t = useMessages().studio.rowDesign;
  const eligible = assets.filter((asset) => asset.status !== "revoked");
  const selected = eligible.find((asset) => asset.id === current.backgroundAssetId);
  if (!eligible.length && !current.backgroundAssetId) return null;
  return (
    <>
      <AssetField
        assets={eligible}
        empty={page ? t.none : t.inherit}
        label={page ? t.pageBackground : t.backgroundImage}
        size="sm"
        unavailable={t.unavailable}
        value={current.backgroundAssetId}
        write={(asset) =>
          set({
            backgroundAssetId: asset?.id,
            backgroundCrop: undefined,
            backgroundMotion: undefined,
            backgroundOverlay: undefined,
            backgroundPosition: undefined,
          })
        }
      />
      {selected?.motion && selected.status === "pending" && (
        <p className="text-sm text-muted-foreground">{t.pendingVideo}</p>
      )}
      {selected?.motion && selected.status === "approved" && (
        <Setting
          choose={(mode) => set({ backgroundMotion: mode === "motion" || undefined })}
          label={t.playback}
          options={["poster", "motion"]}
          value={current.backgroundMotion ? "motion" : "poster"}
        />
      )}
      {selected?.motion && current.backgroundMotion && (
        <>
          <Setting
            choose={(backgroundCrop) => set({ backgroundCrop })}
            label={t.crop}
            options={["cover", "contain"]}
            value={current.backgroundCrop ?? "cover"}
          />
          <Setting
            choose={(backgroundPosition) => set({ backgroundPosition })}
            label={t.focal}
            options={["center", "top", "bottom", "left", "right"]}
            value={current.backgroundPosition ?? "center"}
          />
          <Setting
            choose={(backgroundOverlay) => set({ backgroundOverlay })}
            label={t.overlay}
            options={["soft", "strong"]}
            value={current.backgroundOverlay ?? "strong"}
          />
        </>
      )}
    </>
  );
}

export function PageDesign({
  assets,
  document,
  change,
}: {
  document: Page["document"];
  assets: PageForgeAsset[];
  change: (update: (draft: Page) => void) => void;
}) {
  const t = useMessages().studio.rowDesign;
  return (
    <>
      <Setting
        choose={(value) =>
          change((d) => {
            d.document.heading = value;
          })
        }
        label={t.heading}
        options={["page", "hero"]}
        value={document.heading ?? "page"}
      />
      <Setting
        choose={(value) =>
          change((d) => {
            d.document.header = value;
          })
        }
        label={t.header}
        options={["standard", "compact"]}
        value={document.header ?? "standard"}
      />
      <BackgroundFields
        assets={assets}
        current={document}
        page
        set={(fields) =>
          change((draft) => {
            Object.assign(draft.document, fields);
          })
        }
      />
    </>
  );
}

function MinimumHeight({
  height,
  write,
}: {
  height: Row["minHeight"];
  write: (height: Row["minHeight"]) => void;
}) {
  const t = useMessages().studio.rowDesign;
  return (
    <SelectField
      emptyLabel={t.auto}
      label={t.height}
      onValueChange={(value) => {
        if (value === "half" || value === "full") write(value);
        else if (!value) write(undefined);
      }}
      size="sm"
      value={height?.toString() ?? ""}
    >
      {typeof height === "number" && <SelectItem value={String(height)}>{height} px</SelectItem>}
      <SelectItem value="half">{t.half}</SelectItem>
      <SelectItem value="full">{t.full}</SelectItem>
    </SelectField>
  );
}

type Apply = (operation: Update) => void;
function PlacementDesign({
  row,
  slot,
  page,
  placement,
  apply,
}: {
  page: Page;
  row: Row;
  slot: Row["slots"][number];
  placement: Placement;
  apply: Apply;
}) {
  const t = useMessages().studio.rowDesign;
  const section = page.sections.find((s) => s.id === placement.sectionId);
  if (!section) return null;
  function set(changes: Partial<Placement["presentation"]>) {
    apply({ changes, placementId: placement.id, type: "presentation" });
  }
  return (
    <fieldset className="grid min-w-0 gap-sm border-t pt-sm">
      <legend className="max-w-full truncate pr-sm text-sm font-medium">
        {sectionName(section)}
      </legend>
      <Setting
        choose={(width) => set({ width })}
        label={t.contentWidth}
        options={widths}
        value={placement.presentation.width}
      />
      <Setting
        choose={(padding) => set({ padding: padding === "inherit" ? undefined : padding })}
        label={t.padding}
        options={["inherit", ...spacing]}
        value={placement.presentation.padding ?? "inherit"}
      />
      <StylePicker
        parents={{ column: slot.theme, row: row.theme }}
        scope="placement"
        theme={placement.presentation.theme}
        write={(theme) => set({ theme })}
      />
      <DeviceVisibility
        name={sectionName(section)}
        value={placement.visibility}
        write={(visibility) => apply({ placementId: placement.id, type: "visibility", visibility })}
      />
    </fieldset>
  );
}

export function RowDesign({
  row,
  apply,
  assets,
  page,
}: {
  row: Row;
  apply: Apply;
  assets: PageForgeAsset[];
  page: Page;
}) {
  const t = useMessages().studio.rowDesign;
  const columnLabel = useMessages().studio.themeSources.column;
  function set(changes: Partial<Omit<Row, "id" | "slots">>) {
    apply({ changes, rowId: row.id, type: "layout" });
  }
  return (
    <>
      <Setting
        choose={(width) => set({ width })}
        label={t.width}
        options={widths}
        value={row.width ?? "contained"}
      />
      <Setting
        choose={(surface) => set({ surface })}
        label={t.surface}
        options={["plain", "muted", "tinted", "gradient"]}
        value={row.surface ?? "plain"}
      />
      <BackgroundFields assets={assets} current={row} set={set} />
      <MinimumHeight height={row.minHeight} write={(minHeight) => set({ minHeight })} />
      <Setting
        choose={(gap) => set({ gap: gap === "inherit" ? undefined : gap })}
        label={t.gap}
        options={["inherit", ...spacing]}
        value={row.gap ?? "inherit"}
      />
      <StylePicker parents={{}} scope="row" theme={row.theme} write={(theme) => set({ theme })} />
      {row.slots.map((slot, index) => (
        <fieldset className="grid gap-sm min-w-0" key={slot.id}>
          <legend className="text-sm font-semibold">
            {columnLabel} {index + 1}
          </legend>
          <StylePicker
            parents={{ row: row.theme }}
            scope="column"
            theme={slot.theme}
            write={(theme) =>
              apply((draft) => {
                const target = draft.document.groups
                  .find((item) => item.id === row.id)
                  ?.slots.find((item) => item.id === slot.id);
                if (target) target.theme = theme;
              })
            }
          />
          {slot.placements.map((placement) => (
            <PlacementDesign
              apply={apply}
              key={placement.id}
              page={page}
              placement={placement}
              row={row}
              slot={slot}
            />
          ))}
        </fieldset>
      ))}
    </>
  );
}
