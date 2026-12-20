import { useMessages } from "@internal/config/i18n/react";
import {
  type PageForgeSectionNode as Node,
  pageForgeGroupSettingsSchema,
  pageForgeSectionLimits,
} from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { Switch } from "@mydevstudio/ui/switch";

import {
  acceptsKind,
  groupNeighbor,
  isSearchCollection,
  type locate,
} from "../../sections/block-layout";
import { Choice, type Dispatch } from "./ContentControls";
import { ServiceLayoutFields } from "./ServiceLayoutFields";

type Group = Extract<Node, { kind: "group" }>;
const options = pageForgeGroupSettingsSchema.shape;

export function GroupFields({ group, refresh }: { group: Group; refresh: () => void }) {
  const { sectionAuthoring: a, sectionTools: t, sectionLayouts } = useMessages().studio;
  return (
    <div className="grid min-w-0 gap-sm">
      <ServiceLayoutFields
        group={group}
        onChange={(collection) => {
          group.collection = collection;
          refresh();
        }}
      />
      {isSearchCollection(group.collection) && (
        <p className="text-sm text-muted-foreground">{sectionLayouts.searchHelp}</p>
      )}
      {!group.collection && (
        <>
          <Choice
            choices={options.layout.options}
            label={a.groupLayout}
            value={group.layout}
            write={(value) => {
              group.layout = options.layout.parse(value);
              refresh();
            }}
          />
          {group.layout !== "stack" && (
            <Label className="flex items-center justify-between">
              {a.keep}
              <Switch
                checked={group.smallScreens === "keep"}
                onCheckedChange={(keep) => {
                  group.smallScreens = keep ? "keep" : "stack";
                  refresh();
                }}
              />
            </Label>
          )}
        </>
      )}
      <Choice
        choices={["8", "16", "24", "32"]}
        empty={t.default}
        label={a.gap}
        value={group.gap?.toString()}
        write={(v) => {
          group.gap = options.gap.parse(v ? Number(v) : undefined);
          refresh();
        }}
      />
      <Choice
        choices={options.alignment.unwrap().options}
        empty={t.default}
        label={t.align}
        value={group.alignment}
        write={(v) => {
          group.alignment = options.alignment.parse(v || undefined);
          refresh();
        }}
      />
    </div>
  );
}

type Location = NonNullable<ReturnType<typeof locate>>;
export function GroupCommands({
  location,
  run,
  openBlock,
}: {
  location: Location;
  run: Dispatch;
  openBlock: (key?: string) => void;
}) {
  const { sectionAuthoring: a } = useMessages().studio;
  const { node, siblings } = location;
  const next = groupNeighbor(location);
  function insert(child: Node) {
    if (node.kind !== "group") return;
    if (
      run(
        [{ index: node.children.length, node: child, parentId: node.id, type: "insert" }],
        child.id,
      )
    )
      openBlock(child.id);
  }
  return (
    <>
      {next && (
        <Button
          onClick={() => {
            const id = crypto.randomUUID();
            if (
              run(
                [{ id, ids: [node.id, next.id], settings: { layout: "stack" }, type: "group" }],
                id,
              )
            )
              openBlock(id);
          }}
          variant="outline"
        >
          {a.group}
        </Button>
      )}
      {node.kind === "group" && (
        <>
          <p className="text-sm text-muted-foreground">{a.nesting}</p>
          {acceptsKind(node, "card") && (
            <Button
              onClick={() => insert({ id: crypto.randomUUID(), kind: "card", title: a.newCard })}
              variant="outline"
            >
              {a.addCard}
            </Button>
          )}
          {acceptsKind(node, "service") && (
            <Button
              onClick={() =>
                insert({ id: crypto.randomUUID(), item: { title: a.newService }, kind: "service" })
              }
              variant="outline"
            >
              {a.addService}
            </Button>
          )}
          {acceptsKind(node, "text") && (
            <Button
              onClick={() => insert({ body: "", id: crypto.randomUUID(), kind: "text" })}
              variant="outline"
            >
              {a.addText}
            </Button>
          )}
          <Button
            disabled={siblings.length - 1 + node.children.length > pageForgeSectionLimits.children}
            onClick={() => {
              const focus = node.children[0]?.id;
              if (run([{ id: node.id, type: "ungroup" }], focus)) openBlock(focus);
            }}
            variant="outline"
          >
            {a.ungroup}
          </Button>
        </>
      )}
    </>
  );
}
