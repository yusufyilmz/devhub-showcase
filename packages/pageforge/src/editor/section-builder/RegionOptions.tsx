import { useMessages } from "@internal/config/i18n/react";
import {
  type PageForgeAsset,
  type PageForgeSectionDraft,
  pageForgeSectionFieldsSchema,
} from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { TextField } from "@mydevstudio/ui/text-field";

import { Choice } from "../shared/DesignFields";
import { ActionFields, type Dispatch, MediaFields, SwitchField } from "./ContentControls";
import { SurfaceFields } from "./SurfaceFields";

type Document = PageForgeSectionDraft["document"];
type Props = { doc: Document; refresh: () => void };
const headerOptions = pageForgeSectionFieldsSchema.shape.header.unwrap().shape;
const footerOptions = pageForgeSectionFieldsSchema.shape.footer.unwrap().shape;

export function HeadingOptions({ doc, refresh }: Props) {
  const { sectionAuthoring: a, sectionTools: t } = useMessages().studio;
  const header = doc.header ?? {};
  function update(fields: Document["header"]) {
    doc.header = { ...header, ...fields };
    refresh();
  }
  const stat = header.stat;
  return (
    <details>
      <summary>{a.heading}</summary>
      <div className="grid min-w-0 gap-sm">
        <Choice
          choices={headerOptions.variant.unwrap().options}
          empty={t.default}
          label={a.headingVariant}
          value={header.variant}
          write={(value) => update({ variant: headerOptions.variant.parse(value || undefined) })}
        />
        <Choice
          choices={headerOptions.layout.unwrap().options}
          empty={t.default}
          label={a.headingLayout}
          value={header.layout}
          write={(value) => update({ layout: headerOptions.layout.parse(value || undefined) })}
        />
        <Choice
          choices={["1", "2", "3"]}
          empty={t.default}
          label={a.headingLevel}
          value={header.level?.toString()}
          write={(value) =>
            update({ level: headerOptions.level.parse(value ? Number(value) : undefined) })
          }
        />
        <Choice
          choices={headerOptions.textEffect.unwrap().options}
          empty={t.default}
          label={a.effect}
          value={header.textEffect}
          write={(value) =>
            update({ textEffect: headerOptions.textEffect.parse(value || undefined) })
          }
        />
        <TextField
          label={a.eyebrow}
          onChange={(event) => update({ eyebrow: event.currentTarget.value || undefined })}
          value={header.eyebrow ?? ""}
        />
        <TextField
          label={a.accent}
          onChange={(event) => update({ accent: event.currentTarget.value || undefined })}
          value={header.accent ?? ""}
        />
        {stat && (
          <>
            <TextField
              label={a.statLabel}
              onChange={(event) => update({ stat: { ...stat, label: event.currentTarget.value } })}
              value={stat.label}
            />
            <TextField
              label={a.statValue}
              onChange={(event) => update({ stat: { ...stat, value: event.currentTarget.value } })}
              value={stat.value}
            />
            <TextField
              label={a.description}
              onChange={(event) =>
                update({ stat: { ...stat, description: event.currentTarget.value } })
              }
              value={stat.description ?? ""}
            />
            <TextField
              label={a.statCaption}
              onChange={(event) =>
                update({ stat: { ...stat, caption: event.currentTarget.value || undefined } })
              }
              value={stat.caption ?? ""}
            />
          </>
        )}
        <Button
          onClick={() => update({ stat: stat ? undefined : { label: "", value: "" } })}
          variant="outline"
        >
          {stat ? a.removeStat : a.addStat}
        </Button>
      </div>
    </details>
  );
}

function RegionOptions({ doc, refresh, slot }: Props & { slot: "header" | "footer" }) {
  const { sectionAuthoring: a, sectionTools: t } = useMessages().studio;
  const region = doc[slot];
  const footer = doc.footer;
  return (
    <div className="grid min-w-0 gap-sm">
      {slot === "footer" && (
        <>
          <Choice
            choices={footerOptions.layout.unwrap().options}
            empty={t.default}
            label={a.footerLayout}
            value={footer?.layout}
            write={(value) => {
              doc.footer = { ...footer, layout: footerOptions.layout.parse(value || undefined) };
              refresh();
            }}
          />
          <Choice
            choices={footerOptions.linksLayout.unwrap().options}
            empty={t.default}
            label={a.linksLayout}
            value={footer?.linksLayout}
            write={(value) => {
              doc.footer = {
                ...footer,
                linksLayout: footerOptions.linksLayout.parse(value || undefined),
              };
              refresh();
            }}
          />
          <SwitchField
            checked={footer?.showDivider !== false}
            label={a.divider}
            onCheckedChange={(showDivider) => {
              doc.footer = { ...footer, showDivider };
              refresh();
            }}
          />
        </>
      )}
      {region?.actions?.length ? (
        <>
          <SwitchField
            checked={region.showActions !== false}
            label={a.actions}
            onCheckedChange={(showActions) => {
              region.showActions = showActions;
              refresh();
            }}
          />
          <Choice
            choices={headerOptions.arrangement.unwrap().options}
            empty={t.default}
            label={a.actionLayout}
            value={region.arrangement}
            write={(value) => {
              region.arrangement = headerOptions.arrangement.parse(value || undefined);
              refresh();
            }}
          />
          {region.arrangement !== "stack" && (
            <SwitchField
              checked={region.wrap !== false}
              label={a.wrap}
              onCheckedChange={(wrap) => {
                region.wrap = wrap;
                refresh();
              }}
            />
          )}
        </>
      ) : null}
    </div>
  );
}

export function RegionFields({
  doc,
  assets,
  run,
  refresh,
}: Props & {
  assets: PageForgeAsset[];
  run: Dispatch;
}) {
  const t = useMessages().studio.sectionTools;
  function region(slot: "header" | "footer" | "cover") {
    return (
      <SwitchField
        checked={doc[slot]?.enabled !== false}
        key={slot}
        label={t[slot]}
        onCheckedChange={(enabled) => run([{ enabled, slot, type: "visibility" }])}
      />
    );
  }
  return (
    <>
      <details>
        <summary>{t.layout}</summary>
        <div className="grid gap-sm">
          <TextField
            label={t.name}
            onChange={(event) => {
              doc.name = event.currentTarget.value || undefined;
              refresh();
            }}
            value={doc.name ?? ""}
          />
          <TextField
            label={t.anchor}
            onChange={(event) => {
              doc.anchor = event.currentTarget.value.replace(/^#/, "") || undefined;
              refresh();
            }}
            value={doc.anchor ?? ""}
          />
          <Choice
            choices={["left", "center", "right"]}
            empty={t.default}
            label={t.align}
            value={doc.alignment}
            write={(v) => {
              doc.alignment = v === "left" || v === "center" || v === "right" ? v : undefined;
              refresh();
            }}
          />
          <Choice
            choices={["contained", "full"]}
            empty={t.default}
            label={t.width}
            value={doc.width}
            write={(v) => {
              doc.width = v === "contained" || v === "full" ? v : undefined;
              refresh();
            }}
          />
          {region("header")}
          {region("footer")}
          <MediaFields
            assets={assets}
            label={t.coverImage}
            media={doc.cover}
            write={(media) => {
              doc.cover = media ? { ...media, enabled: doc.cover?.enabled ?? true } : undefined;
              refresh();
            }}
          />
          {doc.cover && region("cover")}
        </div>
      </details>
      <SurfaceFields
        assets={assets}
        kind="background"
        value={doc.background}
        write={(value) => {
          doc.background = value;
          refresh();
        }}
      />
      <details>
        <summary>{t.linkSettings}</summary>
        {(["header", "footer"] as const).map((slot) => (
          <fieldset key={slot}>
            <legend>{slot === "header" ? t.headerActions : t.footerActions}</legend>
            <RegionOptions doc={doc} refresh={refresh} slot={slot} />
            <ActionFields
              createOwner={!doc[slot]}
              items={doc[slot]?.actions}
              ownerId={slot}
              refresh={refresh}
              run={run}
            />
          </fieldset>
        ))}
        <fieldset>
          <legend>{t.footerLinks}</legend>
          <ActionFields
            createOwner={!doc.footer}
            items={doc.footer?.links}
            ownerId="footer"
            refresh={refresh}
            run={run}
            slot="links"
          />
        </fieldset>
      </details>
    </>
  );
}
