import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeSectionItem as Item,
  PageForgeSectionNode as Node,
  PageForgeAsset,
  PageForgeSectionDraft as Section,
} from "@internal/types/page";
import { pageForgeSectionFieldsSchema, pageForgeSectionLimits } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { ArrowDown, ArrowUp, Copy, Trash2 } from "@mydevstudio/ui/icons";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { Switch } from "@mydevstudio/ui/switch";

import type { SectionCommand } from "../../sections/command-schema";
import { sectionReferences } from "../../sections/identity";
import { samplePostingLabel } from "../../sections/search-layouts";
import { Field } from "../shared/DesignFields";

export type Dispatch = (commands: SectionCommand[], focus?: string) => boolean;
type Media = Extract<Node, { kind: "media" }>["media"];
type Props = { refresh: () => void };

export function ItemControls({
  item,
  index,
  count,
  limit,
  run,
}: {
  item: Item;
  index: number;
  count: number;
  limit?: number;
  run: Dispatch;
}) {
  const t = useMessages().studio.sectionTools;
  const id = item.id;
  return (
    <div className="flex items-center justify-end gap-xs">
      <Button
        aria-label={t.previous}
        disabled={!index}
        onClick={() => run([{ id, index: index - 1, type: "move-item" }])}
        presentation="icon"
        size="sm"
        variant="ghost"
      >
        <ArrowUp />
      </Button>
      <Button
        aria-label={t.next}
        disabled={index + 1 === count}
        onClick={() => run([{ id, index: index + 1, type: "move-item" }])}
        presentation="icon"
        size="sm"
        variant="ghost"
      >
        <ArrowDown />
      </Button>
      <Button
        aria-label={t.duplicateItem}
        disabled={limit !== undefined && count >= limit}
        onClick={() =>
          run([
            {
              id,
              ids: sectionReferences(item).id.map(() => crypto.randomUUID()),
              type: "duplicate-item",
            },
          ])
        }
        presentation="icon"
        size="sm"
        variant="ghost"
      >
        <Copy />
      </Button>
      <Button
        aria-label={t.remove}
        onClick={(event) => {
          const row = event.currentTarget.parentElement?.parentElement;
          const next = row?.nextElementSibling ?? row?.previousElementSibling;
          if (run([{ id, type: "remove-item" }]))
            requestAnimationFrame(() => {
              const control =
                next instanceof HTMLButtonElement
                  ? next
                  : next?.querySelector<HTMLElement>("input,button:not(:disabled)");
              control?.focus();
            });
        }}
        presentation="icon"
        size="sm"
        variant="ghost"
      >
        <Trash2 />
      </Button>
    </div>
  );
}

export function Choice({
  label,
  value,
  choices,
  write,
  empty,
}: {
  label: string;
  value?: string;
  choices: readonly string[];
  write: (value: string) => void;
  empty?: string;
}) {
  return (
    <Label className="grid gap-xs text-sm">
      {label}
      <SelectField
        aria-label={label}
        className="w-full"
        onValueChange={(v) => write(v === "__default" ? "" : v)}
        value={value || "__default"}
      >
        {empty && <SelectItem value="__default">{empty}</SelectItem>}
        {choices.map((v) => (
          <SelectItem key={v} value={v}>
            {v}
          </SelectItem>
        ))}
      </SelectField>
    </Label>
  );
}

export function MediaFields({
  assets,
  media,
  write,
  required = false,
  label,
}: {
  assets: PageForgeAsset[];
  media?: Media;
  write: (next: Media | undefined) => void;
  required?: boolean;
  label?: string;
}) {
  const t = useMessages().studio.sectionTools;
  const choices = assets.filter((a) => a.status !== "revoked");
  const a = useMessages().studio.sectionAuthoring;
  if (!choices.length && !media)
    return <p className="text-sm text-muted-foreground">{a.noImages}</p>;
  return (
    <div className="grid min-w-0 gap-sm">
      <Label className="grid gap-xs text-sm">
        {label ?? t.image}
        <SelectField
          aria-label={label ?? t.image}
          className="w-full"
          onValueChange={(assetId) => {
            const asset = choices.find((a) => a.id === assetId);
            if (asset) write({ ...media, alt: asset.label, assetId });
            else if (!required) write(undefined);
          }}
          value={media?.assetId ?? "none"}
        >
          {!required && <SelectItem value="none">{t.none}</SelectItem>}
          {choices.map((a) => (
            <SelectItem key={a.id} value={a.id}>
              {a.label}
            </SelectItem>
          ))}
        </SelectField>
      </Label>
      {media && !choices.some((asset) => asset.id === media.assetId) && (
        <p role="status">{a.mediaMissing}</p>
      )}
      {media && (
        <>
          <Field label={t.alt} value={media.alt} write={(alt) => write({ ...media, alt })} />
          <Field
            label={t.caption}
            value={media.caption}
            write={(caption) => write({ ...media, caption })}
          />
          <Choice
            choices={["fit", "fill"]}
            empty={t.default}
            label={t.imageFit}
            value={media.crop}
            write={(crop) =>
              write({ ...media, crop: crop === "fit" || crop === "fill" ? crop : undefined })
            }
          />
          <Choice
            choices={["1:1", "3:2", "16:9"]}
            empty={t.default}
            label={t.imageRatio}
            value={media.aspect}
            write={(aspect) =>
              write({
                ...media,
                aspect:
                  aspect === "1:1" || aspect === "3:2" || aspect === "16:9" ? aspect : undefined,
              })
            }
          />
        </>
      )}
    </div>
  );
}

type Action = NonNullable<NonNullable<Section["document"]["footer"]>["actions"]>[number];
type Link = Extract<Node, { kind: "links" }>["items"][number];

const buttonShape = pageForgeSectionFieldsSchema.shape.header.unwrap().shape.actions.unwrap()
  .element.options[0].shape;
type ButtonEntry = Extract<Action, { destination: unknown }>;

function LinkFields({ item, refresh, card }: Props & { item: ButtonEntry | Link; card?: boolean }) {
  const { sectionTools: t, sectionAuthoring: a, sectionLayouts } = useMessages().studio;
  const dest = item.destination;
  const editableTarget = dest.type === "external" || dest.type === "anchor";
  const configurable = card && editableTarget && "kind" in item && item.disabled !== undefined;
  const samplePosting =
    configurable && item.kind === "studio-button" && item.label === samplePostingLabel;
  function canEnable(target: Link["destination"]) {
    return (
      (!samplePosting || target.type === "external") &&
      buttonShape.destination.safeParse(target).success
    );
  }
  const validTarget = configurable && canEnable(dest);
  return (
    <>
      <Field
        label={"kind" in item ? t.actionLabel : t.linkLabel}
        value={item.label}
        write={(label) => {
          item.label = label;
          refresh();
        }}
      />
      {"kind" in item && (
        <details>
          <summary>{a.buttonStyle}</summary>
          <div className="grid gap-sm">
            <Choice
              choices={buttonShape.kind.options}
              label={a.buttonType}
              value={item.kind}
              write={(value) => {
                item.kind = buttonShape.kind.parse(value);
                refresh();
              }}
            />
            <Choice
              choices={buttonShape.style.unwrap().options}
              empty={t.default}
              label={a.buttonStyle}
              value={item.style}
              write={(value) => {
                item.style = buttonShape.style.parse(value || undefined);
                refresh();
              }}
            />
            <Choice
              choices={buttonShape.size.unwrap().options}
              empty={t.default}
              label={a.buttonSize}
              value={item.size}
              write={(value) => {
                item.size = buttonShape.size.parse(value || undefined);
                refresh();
              }}
            />
          </div>
        </details>
      )}
      {editableTarget && (
        <Field
          label={t.target}
          value={dest.type === "anchor" ? `#${dest.anchor}` : dest.url}
          write={(value) => {
            item.destination = value.startsWith("#")
              ? { anchor: value.slice(1), type: "anchor" }
              : { type: "external", url: value };
            // Ordinary actions retain the owner's choice while typing an incomplete anchor or URL.
            if (samplePosting && !canEnable(item.destination)) item.disabled = true;
            refresh();
          }}
        />
      )}
      {configurable && (
        <Label className="flex items-center justify-between">
          {sectionLayouts.enableAction} · {item.label}
          <Switch
            checked={!item.disabled && validTarget}
            disabled={!validTarget}
            onCheckedChange={(enabled) => {
              item.disabled = !enabled;
              refresh();
            }}
          />
        </Label>
      )}
      <Label className="flex items-center justify-between">
        {t.newTab}
        <Switch
          checked={!!item.newTab}
          onCheckedChange={(v) => {
            item.newTab = v;
            refresh();
          }}
        />
      </Label>
    </>
  );
}

export function ActionFields({
  card,
  items = [],
  ownerId,
  slot = "actions",
  refresh,
  run,
  createOwner = false,
  nestedButtons = false,
}: Props & {
  card?: boolean;
  createOwner?: boolean;
  nestedButtons?: boolean;
  items?: (Action | Link)[];
  ownerId: string;
  slot?: "actions" | "items" | "links";
  run: Dispatch;
}) {
  const { sectionTools: t, sectionAuthoring: a } = useMessages().studio;
  const limit = nestedButtons ? 2 : pageForgeSectionLimits.actions;
  const full = items.length >= limit;
  function add(kind?: Action["kind"]) {
    const link: Link = {
      destination: { anchor: "contact", type: "anchor" },
      id: crypto.randomUUID(),
      label: t.newLink,
    };
    let item: Action | Link = link;
    if (kind === "quick-links") item = { id: crypto.randomUUID(), items: [link], kind };
    else if (kind === "action-group")
      item = { id: crypto.randomUUID(), items: [{ ...link, kind: "button" }], kind };
    else if (kind) item = { ...link, kind };
    const commands: SectionCommand[] = [];
    if (createOwner && (ownerId === "header" || ownerId === "footer"))
      commands.push({ fields: { [ownerId]: {} }, type: "set" });
    commands.push({ index: items.length, item, ownerId, slot, type: "insert-item" });
    run(commands);
  }
  const buttons = slot === "actions" || nestedButtons;
  return (
    <div className="grid min-w-0 gap-sm">
      {items.map((item, index) => (
        <div className="grid min-w-0 gap-sm border-t pt-sm" key={item.id}>
          {"items" in item ? (
            <fieldset className="min-w-0 border-s ps-sm">
              <legend>{item.kind === "quick-links" ? a.quickLinks : a.buttonGroup}</legend>
              <ActionFields
                items={item.items}
                nestedButtons={item.kind === "action-group"}
                ownerId={item.id}
                refresh={refresh}
                run={run}
                slot="items"
              />
            </fieldset>
          ) : (
            <LinkFields card={card} item={item} refresh={refresh} />
          )}
          <ItemControls count={items.length} index={index} item={item} limit={limit} run={run} />
        </div>
      ))}
      <Button disabled={full} onClick={() => add(buttons ? "button" : undefined)} variant="outline">
        {buttons ? t.action : t.addLinks}
      </Button>
      {slot === "actions" && (
        <>
          <Button disabled={full} onClick={() => add("action-group")} variant="outline">
            {a.addButtons}
          </Button>
          <Button disabled={full} onClick={() => add("quick-links")} variant="outline">
            {a.addQuick}
          </Button>
        </>
      )}
    </div>
  );
}
