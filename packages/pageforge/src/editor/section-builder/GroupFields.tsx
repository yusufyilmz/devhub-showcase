import { useMessages } from "@internal/config/i18n/react";
import {
  type PageForgeSectionNode as Node,
  pageForgeGroupSettingsSchema,
  pageForgeSectionLimits,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { LayoutGrid, Type } from "@mystudio/ui/icons";

import {
  acceptsKind,
  groupNeighbor,
  isSearchCollection,
  type locate,
} from "../../document/sections/block-layout";
import { Choice } from "../shared/DesignFields";
import { DeviceVisibility } from "../shared/DeviceVisibility";
import { type Dispatch, SwitchField } from "./ContentControls";
import { ServiceLayoutFields } from "./ServiceLayoutFields";

type Group = Extract<Node, { kind: "group" }>;
const options = pageForgeGroupSettingsSchema.shape;

export function GroupFields({ group, refresh }: { group: Group; refresh: () => void }) {
  const {
    deviceVisibility,
    sectionAuthoring: a,
    sectionTools: t,
    sectionLayouts,
  } = useMessages().studio;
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
            <SwitchField
              checked={group.smallScreens === "keep"}
              label={a.keep}
              onCheckedChange={(keep) => {
                group.smallScreens = keep ? "keep" : undefined;
                refresh();
              }}
            />
          )}
        </>
      )}
      <DeviceVisibility
        name={deviceVisibility.group}
        value={group.visibility}
        write={(visibility) => {
          group.visibility = visibility;
          refresh();
        }}
      />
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

export function AddBlockButtons({
  group,
  insert,
}: {
  group?: Group;
  insert: (node: Node) => void;
}) {
  const { sectionAuthoring: a } = useMessages().studio;
  const order = group
    ? (["card", "service", "text"] as const)
    : (["text", "card", "service"] as const);
  const blocks = {
    card: { kind: "card", title: a.newCard },
    service: { item: { title: a.newService }, kind: "service" },
    text: { body: "", kind: "text" },
  } as const;
  const labels = { card: a.addCard, service: a.addService, text: a.addText };
  return order.map((kind) =>
    !group || acceptsKind(group, kind) ? (
      <Button
        key={kind}
        onClick={() => insert({ ...blocks[kind], id: crypto.randomUUID() })}
        variant="outline"
      >
        {!group && kind === "text" && <Type />}
        {!group && kind === "card" && <LayoutGrid />}
        {labels[kind]}
      </Button>
    ) : null,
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
          <AddBlockButtons group={node} insert={insert} />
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
