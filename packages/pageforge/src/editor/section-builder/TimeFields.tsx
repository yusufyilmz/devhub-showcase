"use client";

import { useId, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { type PageForgeSectionNode as Node, pageForgeSectionBlocks } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { Switch } from "@mydevstudio/ui/switch";

type TextNode = Extract<Node, { kind: "text" }>;
type Settings = NonNullable<TextNode["countdown"]>;
type CardNode = Extract<Node, { kind: "card" }>;

export function CountdownFields({ node, refresh }: { node: TextNode; refresh: () => void }) {
  const labels = useMessages().studio.sectionTime;
  const field = useId();
  const [zones, setZones] = useState<string[]>([]);
  const [invalid, setInvalid] = useState<Settings>();
  const config = invalid ?? node.countdown;

  function write(next: Settings | undefined) {
    // Keep an incomplete date or zone in the input only. The preview and
    // saved document always use the last valid settings.
    if (!pageForgeSectionBlocks.text.shape.countdown.safeParse(next).success) {
      setInvalid(next);
      return;
    }
    setInvalid(undefined);
    if (next) node.countdown = next;
    else Reflect.deleteProperty(node, "countdown");
    refresh();
  }

  if (!config)
    return (
      <Button
        onClick={() =>
          write({
            completion: labels.completeDefault,
            target: `${new Date(Date.now() + 86_400_000).toISOString().slice(0, 19)}Z`,
            timeZone: "UTC",
          })
        }
        type="button"
        variant="outline"
      >
        {labels.add}
      </Button>
    );

  const issues = pageForgeSectionBlocks.text.shape.countdown.safeParse(config).error?.issues;
  const error = (key: keyof Settings) => issues?.some((issue) => issue.path[0] === key);
  return (
    <fieldset className="grid min-w-0 gap-xs">
      <legend>{labels.countdown}</legend>
      <Label htmlFor={field}>{labels.target}</Label>
      <Input
        aria-invalid={error("target")}
        id={field}
        onChange={(event) => {
          const raw = event.currentTarget.value;
          write({ ...config, target: raw ? `${raw}${raw.length === 16 ? ":00" : ""}Z` : "" });
        }}
        step={1}
        type="datetime-local"
        value={config.target.slice(0, -1)}
      />
      <Label htmlFor={`${field}-zone`}>{labels.timeZone}</Label>
      <Input
        aria-invalid={error("timeZone")}
        id={`${field}-zone`}
        list={`${field}-zones`}
        maxLength={100}
        onChange={(event) => write({ ...config, timeZone: event.currentTarget.value })}
        onFocus={() => {
          if (!zones.length) setZones(Intl.supportedValuesOf?.("timeZone") ?? []);
        }}
        placeholder="Europe/Madrid"
        value={config.timeZone}
      />
      <datalist id={`${field}-zones`}>
        <option value="UTC" />
        {zones.map((zone) => (
          <option key={zone} value={zone} />
        ))}
      </datalist>
      <Label htmlFor={`${field}-message`}>{labels.completion}</Label>
      <Input
        aria-invalid={error("completion")}
        id={`${field}-message`}
        maxLength={120}
        onChange={(event) => write({ ...config, completion: event.currentTarget.value })}
        value={config.completion}
      />
      {invalid && (
        <p className="text-sm text-destructive" role="alert">
          {labels.invalid}
        </p>
      )}
      <Button onClick={() => write(undefined)} type="button" variant="ghost">
        {labels.remove}
      </Button>
    </fieldset>
  );
}

export function MilestoneField({
  node,
  siblings,
  refresh,
}: {
  node: CardNode;
  siblings: Node[];
  refresh: () => void;
}) {
  const labels = useMessages().studio.sectionTime;
  const current = siblings.find((item) => item.kind === "card" && item.current);
  return (
    <Label className="flex items-center justify-between">
      {labels.current}
      <Switch
        checked={current?.id === node.id}
        onCheckedChange={(checked) => {
          for (const sibling of siblings) {
            if (sibling.kind === "card" && sibling.current) {
              Reflect.deleteProperty(sibling, "current");
            }
          }
          if (checked) node.current = true;
          refresh();
        }}
      />
    </Label>
  );
}
