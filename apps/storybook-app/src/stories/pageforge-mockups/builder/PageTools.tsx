import css from "./pageBuilder.module.css";

import { useState } from "react";

import { Button } from "@mydevstudio/ui/button";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BriefcaseBusiness,
  ChevronRight,
  Columns2,
  Copy,
  FileText,
  GalleryHorizontal,
  GripVertical,
  Heading,
  Images,
  LayoutPanelTop,
  LayoutTemplate,
  ListCollapse,
  Mail,
  PanelsTopLeft,
  PanelTop,
  Pencil,
  Pin,
  Plus,
  Trash2,
  Type,
  UserRound,
} from "@mydevstudio/ui/icons";
import { Link } from "@mydevstudio/ui/link";
import { Switch } from "@mydevstudio/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@mydevstudio/ui/tabs";

import { readAppearance, setSectionAppearance, spaceFor, spacingOptions } from "./appearance";
import { Choices } from "./Choices";
import { ComponentCustomizer, canCustomize } from "./ComponentCustomizer";
import { SectionFields } from "./ContentFields";
import { ContentSettings } from "./ContentSettings";
import { LayoutSample, ThemeControls, VisualPicker } from "./InspectorControls";
import { PartInspector } from "./PartInspector";
import {
  changeLayout,
  type Group,
  type Item,
  insert,
  type Kind,
  library,
  makeGroup,
  makeItem,
  move,
  revise,
  type Slot,
  slotName,
  updateGroup,
} from "./pageModel";
import { parts } from "./parts";
import { BrowseCatalog, pageExamples } from "./SectionCatalog";
import type { Study } from "./usePageStudy";

export type ToolsProps = {
  study: Study;
  open: (id: string, part?: string) => void;
  insertAt: (id: string) => void;
  close: () => void;
  backToPage: () => void;
};
const spacing = ["tight", "normal", "roomy"] as const;

// Design references for the study only. Keep Figma IDs out of page documents.
const reference = {
  Contact: ["Studio contacts", "3533-28049"],
  FAQ: ["FAQ · standard", "4204-38196"],
  Gallery: ["Artwork cards", "3468-26210"],
  Heading: ["Heading", "435-5352"],
  Hero: ["Hero · Split image", "3320-10755"],
  Mixed: ["Custom", "435-8760"],
  Profile: ["About · Profile", "3396-28933"],
  "Rich Text": ["Text · Reading column", "435-5445"],
  Services: ["Services · Canonical recipes", "3221-6018"],
  Work: ["Projects · Project index", "3452-14478"],
} satisfies Record<Kind, [string, string]>;

const designUrl = (node: string) =>
  `https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=${node}`;

const sectionIcons = {
  Contact: Mail,
  FAQ: ListCollapse,
  Gallery: Images,
  Heading,
  Hero: PanelsTopLeft,
  Mixed: LayoutPanelTop,
  Profile: UserRound,
  "Rich Text": Type,
  Services: GalleryHorizontal,
  Work: BriefcaseBusiness,
} satisfies Record<Kind, typeof Type>;

export function AddPanel({ study, close }: ToolsProps) {
  const { page, group, slot, item, edge } = study;
  // Only a named column is a direct insertion target. A selected group may contain several columns.
  const [newRow, setNewRow] = useState(!slot || !!item);
  const destination = newRow ? undefined : (slot ?? group?.slots[0]);
  const name = group && destination ? slotName(page, group, destination) : "New group at the end";
  const target =
    edge && item
      ? `Insert ${edge === "left" || edge === "right" ? `${edge} of` : edge} ${item.kind}`
      : destination && item
        ? `${name} · after ${item.kind}`
        : name;
  function place(source: Kind | Item) {
    const before =
      destination && item ? destination.items[destination.items.indexOf(item) + 1]?.id : undefined;
    study.place(source, destination?.id, before, edge);
    close();
  }
  function add(style: "single" | "split" | "showcase") {
    study.add(makeGroup(style), group?.id);
    close();
  }
  return (
    <div className={css.toolbox}>
      <h2>Add to {page.name}</h2>
      {!edge && (
        <>
          <h3>Page layout</h3>
          <div className={css.tiles}>
            <Button onClick={() => add("single")} variant="outline">
              <LayoutSample layout="single" />
              Full width
            </Button>
            <Button onClick={() => add("split")} variant="outline">
              <LayoutSample layout="split" width={50} />
              Two columns
            </Button>
          </div>
          <Button
            aria-label="Add profile and work split"
            onClick={() => add("showcase")}
            variant="outline"
          >
            <LayoutTemplate />
            Profile and work split
          </Button>
        </>
      )}
      <h3>Sections</h3>
      {group && !edge && (
        <Choices
          choose={(v) => setNewRow(v === "new group")}
          name="Insert into"
          options={["current", "new group"]}
          value={newRow ? "new group" : "current"}
        />
      )}
      <p>{target}</p>
      <BrowseCatalog
        action={(entry) => ({ apply: () => place(entry), label: `Add ${entry.kind}` })}
        destination={`${page.name} · ${target}`}
        entries={pageExamples}
        initial={pageExamples[0]}
        theme={{ ...page.theme, mode: study.appearance }}
      />
      <div className={css.tiles}>
        {library.map((kind) => {
          const Icon = sectionIcons[kind];
          return (
            <Button
              aria-label={`Add ${kind}`}
              draggable
              key={kind}
              onClick={() => place(kind)}
              onDragEnd={study.stopDrag}
              onDragStart={(e) => study.startDrag(e, { kind, type: "new" })}
              variant="outline"
            >
              <Icon aria-hidden="true" className="size-5 text-primary" />
              <span className="flex items-center gap-xs">
                <GripVertical aria-hidden="true" className="size-3 text-muted-foreground" />
                {kind}
              </span>
            </Button>
          );
        })}
      </div>
      <p>Click to insert here, or drag to a column.</p>
      <p className="border-t border-border pt-sm">
        More designs in Figma ·{" "}
        <Link href={designUrl("3352-36045")} showExternalIcon target="_blank">
          Section Templates
        </Link>
      </p>
    </div>
  );
}

function Order({
  label,
  index,
  length,
  onMove,
}: {
  label: string;
  index: number;
  length: number;
  onMove: (delta: number) => void;
}) {
  return (
    <>
      <Button
        aria-label={`Move ${label} up`}
        disabled={index === 0}
        onClick={() => onMove(-1)}
        presentation="icon"
        size="sm"
        variant="ghost"
      >
        <ArrowUp />
      </Button>
      <Button
        aria-label={`Move ${label} down`}
        disabled={index === length - 1}
        onClick={() => onMove(1)}
        presentation="icon"
        size="sm"
        variant="ghost"
      >
        <ArrowDown />
      </Button>
    </>
  );
}
function OutlineItem({
  study,
  slot,
  item,
  open,
}: {
  study: Study;
  slot: Slot;
  item: Item;
  open: ToolsProps["open"];
}) {
  const index = slot.items.indexOf(item);
  return (
    <div className={css.line} data-active={item === study.item}>
      <Button
        aria-label={`Select ${item.kind}`}
        className={css.flex}
        draggable
        onClick={() => {
          study.show(item.id);
          open(item.id);
        }}
        onDragEnd={study.stopDrag}
        onDragStart={(e) => study.startDrag(e, { id: item.id, type: "move" })}
        size="sm"
        variant="ghost"
      >
        <GripVertical />
        {item.kind}
      </Button>
      {slot.items.length > 1 && (
        <Order
          index={index}
          label={item.kind}
          length={slot.items.length}
          onMove={(delta) =>
            study.commit(
              move(
                study.page,
                item.id,
                slot.id,
                slot.items[delta === 1 ? index + 2 : index - 1]?.id,
              ),
              item.id,
            )
          }
        />
      )}
      <Switch
        aria-label={`Show ${item.kind}`}
        checked={!item.hidden}
        onCheckedChange={(shown) =>
          study.commit(revise(study.page, item.id, { hidden: !shown }), item.id)
        }
      />
    </div>
  );
}

export function OutlinePanel({
  study,
  open,
  insertAt,
  showPageTheme,
}: ToolsProps & { showPageTheme: () => void }) {
  const { page, commit } = study;
  return (
    <div className={`${css.toolbox} ${css.outline}`}>
      <h2>Page layout</h2>
      <Button className={css.pageRow} onClick={() => open(page.id)} variant="outline">
        <FileText />
        <span className="truncate">{page.name}</span>
        <ChevronRight />
      </Button>
      {page.groups.map((group, i) => {
        const name = `Group ${i + 1}`;
        return (
          <div className={css.tree} key={group.id}>
            <div className={css.line} data-active={study.group === group}>
              <Button
                aria-label={`Select ${name}`}
                className={css.flex}
                onClick={() => {
                  study.show(group.id);
                  open(group.id);
                }}
                size="sm"
                variant="ghost"
              >
                {group.slots.length === 2 ? <Columns2 /> : <PanelTop />}
                {name}
              </Button>
              <Order
                index={i}
                label={name}
                length={page.groups.length}
                onMove={(delta) => {
                  const groups = [...page.groups];
                  groups.splice(i, 1);
                  groups.splice(i + delta, 0, group);
                  commit({ ...page, groups }, group.id);
                  study.show(group.id);
                }}
              />
            </div>
            {group.slots.map((slot, j) => (
              <div className={css.branch} key={slot.id}>
                <div className={css.line} data-active={study.slot === slot}>
                  <Button
                    className={css.flex}
                    onClick={() => open(slot.id)}
                    size="sm"
                    variant="ghost"
                  >
                    {group.pin === slot.id && <Pin />}
                    {group.slots.length === 1
                      ? "Full width"
                      : j === 0
                        ? "Left column"
                        : "Right column"}
                  </Button>
                  <Button
                    aria-label={`Add to ${slotName(page, group, slot)}`}
                    onClick={() => insertAt(slot.id)}
                    presentation="icon"
                    size="sm"
                    variant="ghost"
                  >
                    <Plus />
                  </Button>
                </div>
                {slot.items.map((item) => (
                  <OutlineItem item={item} key={item.id} open={open} slot={slot} study={study} />
                ))}
              </div>
            ))}
          </div>
        );
      })}
      <Button onClick={() => insertAt(page.id)}>
        <Plus />
        Add group or section
      </Button>
      <h3>Appearance</h3>
      <Button className={css.pageRow} onClick={showPageTheme} variant="outline">
        <span className="grid gap-xs py-xs text-left">
          Page theme
          <span className="text-xs capitalize text-muted-foreground">
            {page.theme.brand ?? "Default"} · {page.theme.mode ?? "Light"}
          </span>
        </span>
        <ChevronRight />
      </Button>
    </div>
  );
}

export function ThemePanel(props: ToolsProps) {
  const { study } = props;
  const { item, page, commit, group } = study;
  const [whole, setWhole] = useState(!item);
  const local = !whole && item;
  const theme = local ? readAppearance(local.section, local.appearance) : page.theme;
  function change(values: typeof page.theme) {
    if (local) {
      commit(revise(page, local.id, setSectionAppearance(local.section, values)));
    } else {
      if (values.mode !== page.theme.mode) study.setAppearance(undefined);
      commit({ ...page, theme: values });
    }
  }
  return (
    <div className={css.toolbox}>
      {item && (
        <Choices
          choose={(v) => setWhole(v === "page")}
          name="Apply to"
          options={["section", "page"]}
          value={local ? "section" : "page"}
        />
      )}
      <ThemeControls
        change={change}
        inheritedMode={local ? study.appearance : "light"}
        layout={
          local ? (
            <ItemLayout item={local} study={study} />
          ) : group && !item ? (
            <GroupTools {...props} group={group} />
          ) : (
            <PageLayout {...props} />
          )
        }
        scope={local ? "section" : "page"}
        theme={theme}
        title={`${local ? local.kind : page.name} theme`}
      />
      {!local && study.appearance !== (page.theme.mode ?? "light") && (
        <Button onClick={() => study.setAppearance(undefined)} size="sm" variant="outline">
          Preview in {page.theme.mode ?? "light"} mode
        </Button>
      )}
      <Button
        disabled={!!local && !Object.keys(theme).length}
        onClick={() => {
          if (local) return change({});
          study.setAppearance(undefined);
          change({ brand: "violet", mode: "light" });
        }}
        variant="outline"
      >
        {local ? "Inherit page theme" : "Reset page theme"}
      </Button>
    </div>
  );
}

function GroupTools({ study, group, insertAt, open, close }: ToolsProps & { group: Group }) {
  const [confirm, setConfirm] = useState<"collapse" | "remove">();
  const { page, commit, slot } = study;
  const [left, right] = group.slots;
  const name = `Group ${page.groups.indexOf(group) + 1}`;
  function set(changes: Partial<Group>) {
    commit(updateGroup(page, group.id, changes));
  }
  const sections = group.slots.flatMap((s) => s.items.map((i) => i.kind));
  return (
    <div className={css.toolbox}>
      <h2>{slot ? slotName(page, group, slot) : name}</h2>
      <Button onClick={() => open(page.id)} size="sm" variant="ghost">
        <ArrowLeft />
        Page settings
      </Button>
      <VisualPicker
        choose={(style) => {
          if (style === "single" && right?.items.length) setConfirm("collapse");
          else commit(updateGroup(page, group.id, changeLayout(group, style)), group.id);
        }}
        name="Layout"
        options={["single", "split"] as const}
        preview={(layout) => <LayoutSample layout={layout} width={group.width} />}
        value={right ? "split" : "single"}
      />
      {confirm && (
        <div className={css.confirm}>
          <p>
            {confirm === "collapse"
              ? "One column in this order"
              : "Remove this group and its contents"}{" "}
            · {sections.join(" → ") || "Empty"}
          </p>
          <Button
            onClick={() => {
              if (confirm === "remove") {
                commit({ ...page, groups: page.groups.filter((g) => g !== group) }, page.id);
                close();
              } else commit(updateGroup(page, group.id, changeLayout(group, "single")), group.id);
              setConfirm(undefined);
            }}
            size="sm"
          >
            {confirm === "collapse" ? "Merge columns" : "Remove group"}
          </Button>
          <Button onClick={() => setConfirm(undefined)} size="sm" variant="ghost">
            Cancel
          </Button>
        </div>
      )}
      {right && (
        <>
          <Choices
            choose={(v) => set({ width: Number(v.split("/")[0]) })}
            name={`Column width · ${group.width}% / ${100 - group.width}%`}
            options={["35/65", "50/50", "65/35"]}
            value={`${group.width}/${100 - group.width}`}
          />
          <Choices
            choose={(v) =>
              set({ pin: v === "none" ? undefined : v === "left" ? left.id : right.id })
            }
            name="Pin on desktop"
            options={["none", "left", "right"]}
            value={group.pin === left.id ? "left" : group.pin === right.id ? "right" : "none"}
          />
          <p>On phones and in short windows, long columns scroll normally.</p>
        </>
      )}
      <VisualPicker
        choose={(gap) => set({ gap })}
        columns={3}
        name={`Group gap · ${group.gap ? "Local" : "From page"}`}
        options={spacing}
        preview={(layout) => <LayoutSample layout={layout} />}
        value={group.gap ?? spaceFor(page.theme)}
      />
      {group.gap && (
        <Button onClick={() => set({ gap: undefined })} size="sm" variant="ghost">
          Use page gap
        </Button>
      )}
      <VisualPicker
        choose={(surface) => set({ surface })}
        columns={3}
        name="Background"
        options={["plain", "tinted", "muted"]}
        preview={(surface) => <span className={css.surface} data-surface={surface} />}
        value={group.surface ?? "plain"}
      />
      <Button onClick={() => insertAt(slot?.id ?? left.id)} variant="outline">
        <Plus />
        Add section
      </Button>
      <Button onClick={() => setConfirm("remove")} size="sm" variant="ghost">
        <Trash2 />
        Delete group
      </Button>
    </div>
  );
}

function ItemLayout({ study, item }: { study: Study; item: Item }) {
  const { page, edit, commit } = study;
  const { section } = item;
  return (
    <div className="grid min-w-0 gap-sm">
      {section.document.content.some((n) => n.kind === "group") && (
        <ContentSettings
          apply={(next) => commit(revise(page, item.id, { section: next }))}
          edit={edit}
          placement={item.id}
          section={section}
        />
      )}
      <VisualPicker
        choose={(padding) => commit(revise(page, item.id, { padding }))}
        columns={3}
        name={`Section padding · ${item.padding ? "Local" : "From page"}`}
        options={spacing}
        preview={(layout) => <LayoutSample layout={layout} />}
        value={
          item.padding ?? spaceFor(readAppearance(section, item.appearance), spaceFor(page.theme))
        }
      />
      {item.padding && (
        <Button
          onClick={() => commit(revise(page, item.id, { padding: undefined }))}
          variant="ghost"
        >
          Use page padding
        </Button>
      )}
    </div>
  );
}

function ItemTools({ study, open, close, backToPage }: ToolsProps) {
  const { item, slot, group, edit, page, commit, part } = study;
  if (!item || !slot || !group) return null;
  const section = item.section;
  const [design, node] = reference[item.kind];
  const current = parts(section.document.content).find((p) => p.node.id === part);
  const editSection = (
    <Button onClick={() => study.startSection(item, undefined, part)} size="sm">
      <Pencil aria-hidden="true" />
      Edit section
    </Button>
  );
  if (part && (current || part === "footer" || part === "cover"))
    return (
      <>
        <div className="grid p-sm pr-xl">{editSection}</div>
        <PartInspector
          active={part}
          choose={(id) => study.select(item.id, id)}
          edit={edit}
          part={current}
          section={section}
        />
      </>
    );
  function duplicate() {
    if (!item || !slot) return;
    const photos = page.photos && { ...page.photos };
    const copy = makeItem(item.kind, item, photos);
    commit(
      insert({ ...page, photos }, copy, slot.id, slot.items[slot.items.indexOf(item) + 1]?.id),
      copy.id,
    );
    study.show(copy.id);
  }
  return (
    <div className={css.toolbox}>
      <h2>{item.kind}</h2>
      <div className={css.line}>
        <Button onClick={backToPage} size="sm" variant="ghost">
          <ArrowLeft />
          Back to page
        </Button>
        {editSection}
      </div>
      <Tabs defaultValue="section">
        <TabsList aria-label="Section properties" className="w-full">
          <TabsTrigger value="section">Section</TabsTrigger>
          {canCustomize(section) && <TabsTrigger value="customize">Customize</TabsTrigger>}
        </TabsList>
        <TabsContent className="grid min-w-0 gap-sm" value="section">
          <Button onClick={() => open(slot.id)} size="sm" variant="outline">
            {slotName(page, group, slot)}
            <ChevronRight />
          </Button>
          <ItemLayout item={item} study={study} />
          <SectionFields
            choose={(p) => study.select(item.id, p)}
            clear={() => {
              commit(revise(page, item.id, null), slot.id);
              close();
            }}
            edit={edit}
            section={section}
          />
        </TabsContent>
        <TabsContent value="customize">
          <ComponentCustomizer edit={edit} section={section} />
        </TabsContent>
      </Tabs>
      <div className={css.line}>
        <Button onClick={duplicate} size="sm" variant="outline">
          <Copy />
          Duplicate
        </Button>
        <Button
          onClick={() => commit(revise(page, item.id, { hidden: !item.hidden }))}
          size="sm"
          variant="outline"
        >
          {item.hidden ? "Show" : "Hide"}
        </Button>
      </div>
      <h3>Move to</h3>
      {page.groups.flatMap((g) =>
        g.slots.map((s) => (
          <Button
            disabled={s === slot}
            key={s.id}
            onClick={() => {
              commit(move(page, item.id, s.id), item.id);
              study.show(item.id);
            }}
            size="sm"
            variant="ghost"
          >
            {slotName(page, g, s)}
          </Button>
        )),
      )}
      <p>
        Figma ·{" "}
        <Link href={designUrl(node)} showExternalIcon target="_blank">
          {design}
        </Link>
      </p>
    </div>
  );
}

export function SettingsPanel(props: ToolsProps) {
  const { group, item } = props.study;
  if (item) return <ItemTools {...props} />;
  if (group) return <GroupTools {...props} group={group} />;
  return (
    <div className={css.toolbox}>
      <h2>Page settings</h2>
      <PageLayout {...props} />
    </div>
  );
}

function PageLayout(props: ToolsProps) {
  const { study, insertAt } = props;
  const { page } = study;
  return (
    <div className="grid min-w-0 gap-sm">
      <VisualPicker
        choose={(gap) =>
          study.commit({ ...page, theme: { ...page.theme, spacing: spacingOptions[gap] } })
        }
        columns={3}
        name="Page spacing"
        options={spacing}
        preview={(layout) => <LayoutSample layout={layout} />}
        value={spaceFor(page.theme)}
      />
      <p>Groups and sections follow this spacing unless you override it.</p>
      {page.groups.length > 0 && <h3>Group layouts</h3>}
      {page.groups.map((entry, index) => (
        <Button
          className={css.groupRow}
          key={entry.id}
          onClick={() => {
            study.show(entry.id);
            props.open(entry.id);
          }}
          variant="outline"
        >
          <LayoutSample
            layout={entry.slots.length === 2 ? "split" : "single"}
            width={entry.width}
          />
          <span className="grid min-w-0 text-left">
            Group {index + 1}
            <span className="truncate text-xs text-muted-foreground">
              {entry.slots
                .flatMap((column) => column.items.map((section) => section.kind))
                .join(" · ") || "Empty"}
            </span>
          </span>
          <ChevronRight />
        </Button>
      ))}
      <Button onClick={() => insertAt(page.id)} variant="outline">
        <Plus />
        Add group or section
      </Button>
    </div>
  );
}
