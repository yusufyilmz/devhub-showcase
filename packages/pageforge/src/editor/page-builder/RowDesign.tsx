"use client";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgePageDraft as Page, PageForgeAsset } from "@internal/types/page";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import type { GroupEdit } from "../../pages/group-edits";
import { sectionName } from "../shared/DesignFields";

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
    <div className="grid min-w-0 gap-xs text-sm">
      {label}
      <SelectField
        aria-label={label}
        className="w-full"
        onValueChange={(next) => {
          const selected = options.find((option) => option === next);
          if (selected) choose(selected);
        }}
        size="sm"
        value={value}
      >
        {options.map((key) => (
          <SelectItem key={key} value={key}>
            {labels[key]}
          </SelectItem>
        ))}
      </SelectField>
    </div>
  );
}

export function PageDesign({
  document,
  change,
}: {
  document: Page["document"];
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
    <div className="grid min-w-0 gap-xs text-sm">
      {t.height}
      <SelectField
        aria-label={t.height}
        className="w-full"
        emptyLabel={t.auto}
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
    </div>
  );
}

function BackgroundImage({
  id,
  assets,
  write,
}: {
  id?: string;
  assets: PageForgeAsset[];
  write: (value?: string) => void;
}) {
  const t = useMessages().studio.rowDesign;
  const available = assets.filter((asset) => asset.status !== "revoked");
  if (!id && !available.length) return null;
  return (
    <div className="grid min-w-0 gap-xs text-sm">
      {t.backgroundImage}
      <SelectField
        aria-label={t.backgroundImage}
        className="w-full"
        emptyLabel={t.none}
        onValueChange={(value) => write(value || undefined)}
        size="sm"
        value={id ?? ""}
      >
        {id && !available.some((asset) => asset.id === id) && (
          <SelectItem disabled value={id}>
            {t.unavailable}
          </SelectItem>
        )}
        {available.map((asset) => (
          <SelectItem key={asset.id} value={asset.id}>
            {asset.label}
          </SelectItem>
        ))}
      </SelectField>
    </div>
  );
}

type Apply = (operation: GroupEdit) => void;
function PlacementDesign({
  page,
  placement,
  apply,
}: {
  page: Page;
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
      <BackgroundImage
        assets={assets}
        id={row.backgroundAssetId}
        write={(backgroundAssetId) => set({ backgroundAssetId })}
      />
      <MinimumHeight height={row.minHeight} write={(minHeight) => set({ minHeight })} />
      <Setting
        choose={(gap) => set({ gap: gap === "inherit" ? undefined : gap })}
        label={t.gap}
        options={["inherit", ...spacing]}
        value={row.gap ?? "inherit"}
      />
      {row.slots.flatMap((slot) =>
        slot.placements.map((placement) => (
          <PlacementDesign apply={apply} key={placement.id} page={page} placement={placement} />
        )),
      )}
    </>
  );
}
