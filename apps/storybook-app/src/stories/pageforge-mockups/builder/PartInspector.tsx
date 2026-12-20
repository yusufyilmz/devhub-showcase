import styles from "./playground.module.css";

import { type PageForgeSectionDraft, pageForgeSectionLimits } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { ChevronLeft, Plus, Trash2 } from "@mydevstudio/ui/icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@mydevstudio/ui/tabs";

import { ComponentCustomizer, canCustomize } from "./ComponentCustomizer";
import { BlockFields, RegionFields } from "./ContentFields";
import { allocate } from "./fixtures";
import { type Edit, type Part, parts, partTitle } from "./parts";

type Props = {
  section: PageForgeSectionDraft;
  part?: Part;
  active: string;
  edit: Edit;
  choose: (id: string) => void;
};

export function PartInspector({ section, part, active, edit, choose }: Props) {
  const node = part?.node;
  const card = node?.kind === "card" || node?.kind === "service" ? node : undefined;
  const name = section.document.name ?? "Section";
  const canAdd =
    part &&
    part.siblings < pageForgeSectionLimits.children &&
    parts(section.document.content).length < pageForgeSectionLimits.nodes;
  function add() {
    if (!card || !part || !canAdd) return;
    const id = allocate();
    const base = card.card ? { card: card.card, id } : { id };
    edit({
      index: part.index + 1,
      node:
        card.kind === "service"
          ? { ...base, item: { title: "New card" }, kind: "service" }
          : { ...base, kind: "card", title: "New card" },
      parentId: part.parentId,
      type: "insert",
    });
    choose(id);
  }
  const fields = (
    <div className="grid gap-sm">
      {node ? (
        <BlockFields edit={edit} node={node} />
      ) : (
        <RegionFields edit={edit} part={active} section={section} />
      )}
      {card && (
        <Button disabled={!canAdd} onClick={add} size="sm" variant="outline">
          <Plus />
          Add another card
        </Button>
      )}
    </div>
  );
  return (
    <aside aria-label="Properties" className={styles.rail}>
      <Button
        aria-label={`Back to ${name}`}
        className="justify-self-start"
        onClick={() => choose("header")}
        size="sm"
        variant="ghost"
      >
        <ChevronLeft />
        {name}
      </Button>
      <h2 className="text-base font-semibold wrap-anywhere">
        {node ? partTitle(node) : active === "footer" ? "Footer" : "Cover"}
      </h2>
      {canCustomize(section, active) ? (
        <Tabs defaultValue="content">
          <TabsList aria-label="Component properties" className="w-full">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="customize">Customize</TabsTrigger>
          </TabsList>
          <TabsContent value="content">{fields}</TabsContent>
          <TabsContent value="customize">
            <ComponentCustomizer active={active} edit={edit} section={section} />
          </TabsContent>
        </Tabs>
      ) : (
        fields
      )}
      {node && (
        <Button
          onClick={() => {
            edit({ id: node.id, type: "remove" });
            choose("header");
          }}
          size="sm"
          variant="ghost"
        >
          <Trash2 />
          {card ? "Remove card" : "Remove block"}
        </Button>
      )}
    </aside>
  );
}
