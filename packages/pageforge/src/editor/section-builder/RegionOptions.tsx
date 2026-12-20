import { useMessages } from "@internal/config/i18n/react";
import { type PageForgeSectionDraft, pageForgeSectionFieldsSchema } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { Switch } from "@mydevstudio/ui/switch";

import { Field } from "../shared/DesignFields";
import { Choice } from "./ContentControls";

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
        <Field
          label={a.eyebrow}
          value={header.eyebrow}
          write={(v) => update({ eyebrow: v || undefined })}
        />
        <Field
          label={a.accent}
          value={header.accent}
          write={(v) => update({ accent: v || undefined })}
        />
        {stat && (
          <>
            <Field
              label={a.statLabel}
              value={stat.label}
              write={(label) => update({ stat: { ...stat, label } })}
            />
            <Field
              label={a.statValue}
              value={stat.value}
              write={(value) => update({ stat: { ...stat, value } })}
            />
            <Field
              label={a.description}
              value={stat.description}
              write={(description) => update({ stat: { ...stat, description } })}
            />
            <Field
              label={a.statCaption}
              value={stat.caption}
              write={(v) => update({ stat: { ...stat, caption: v || undefined } })}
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

export function RegionOptions({ doc, refresh, slot }: Props & { slot: "header" | "footer" }) {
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
          <Label className="flex items-center justify-between">
            {a.divider}
            <Switch
              checked={footer?.showDivider !== false}
              onCheckedChange={(showDivider) => {
                doc.footer = { ...footer, showDivider };
                refresh();
              }}
            />
          </Label>
        </>
      )}
      {region?.actions?.length ? (
        <>
          <Label className="flex items-center justify-between">
            {a.actions}
            <Switch
              checked={region.showActions !== false}
              onCheckedChange={(showActions) => {
                region.showActions = showActions;
                refresh();
              }}
            />
          </Label>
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
            <Label className="flex items-center justify-between">
              {a.wrap}
              <Switch
                checked={region.wrap !== false}
                onCheckedChange={(wrap) => {
                  region.wrap = wrap;
                  refresh();
                }}
              />
            </Label>
          )}
        </>
      ) : null}
    </div>
  );
}
