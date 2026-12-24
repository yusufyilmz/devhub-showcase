import css from "./pageBuilder.module.css";
import shared from "./playground.module.css";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { blockFields, headingFields } from "@internal/pageforge/sections";
import type { PageForgeSectionLayout } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { ArrowUpRight, Asterisk, GripVertical, Pencil, Plus } from "@mystudio/ui/icons";
import { ThemeScope } from "@mystudio/ui/theme-scope";

import { previewTheme, readAppearance, spaceFor } from "./appearance";
import { CanvasActions } from "./CanvasActions";
import { Divider } from "./Divider";
import { visibleCells } from "./fixtures";
import { PhotoContext } from "./ImageEditor";
import { InlineText, type Picking } from "./InlineText";
import {
  type Edge,
  type Group,
  type Item,
  makeGroup,
  revise,
  type Slot,
  slotName,
  updateGroup,
} from "./page-model";
import { SectionGrid } from "./SectionGrid";
import { SectionPreview } from "./SectionPreview";
import type { Study } from "./usePageStudy";

type Props = {
  study: Study;
  open: (id: string, part?: string) => void;
  insertAt: (id: string, edge?: Edge) => void;
};
const art = [
  "/examples/orbit-brand.svg",
  "/artwork/projects/art-pf-posters.svg",
  "/examples/atlas-interface.svg",
  "/examples/signal-cover.svg",
];

const rotations = Array.from({ length: 54 }, (_, step) => (step * 180) / 54);

function Print() {
  return (
    <svg aria-hidden="true" className={css.print} viewBox="0 0 420 340">
      {rotations.map((angle) => (
        <ellipse
          cx={210 + 54 * Math.cos((angle * Math.PI) / 90)}
          cy={170 + 26 * Math.sin((angle * Math.PI) / 90)}
          fill="none"
          key={angle}
          rx="143"
          ry="78"
          stroke="currentColor"
          strokeWidth="1.65"
          transform={`rotate(${angle} 210 170)`}
        />
      ))}
    </svg>
  );
}

type ContentProps = { item: Item; picking?: Picking };

function PortfolioHeading({ item, picking }: ContentProps) {
  const { section, kind } = item;
  const { header, content } = section.document;
  const fields = headingFields(section.document);
  const title = header?.title && (
    <span data-text-effect={header.textEffect}>
      <InlineText field={fields.title} picking={picking} />
    </span>
  );
  const description = header?.description && (
    <p>
      <InlineText field={fields.description} picking={picking} />
    </p>
  );
  if (kind === "Hero")
    return (
      <div className={css.hero}>
        <div>
          <h1>{title}</h1>
          {description}
        </div>
        <Print />
      </div>
    );
  if (kind === "Profile")
    return (
      <div className={css.bio}>
        <div aria-hidden="true" className={css.portrait} />
        <h2>{title}</h2>
        {description}
      </div>
    );
  if (kind === "Contact")
    return (
      <div className={css.contact}>
        <h2>{title}</h2>
        {description}
      </div>
    );
  if (kind === "Work")
    return (
      <div className={css.work}>
        <h2>{title}</h2>
        {description}
        {content
          .filter((node) => node.kind === "text" && node.enabled !== false)
          .map((node, i) => {
            const [name, body] = blockFields(node);
            return (
              <article key={node.id}>
                <div
                  className={css.art}
                  style={{ backgroundImage: `url(${art[i % art.length]})` }}
                />
                <div className={css.credit}>
                  <h3>{name.value && <InlineText field={name} picking={picking} />}</h3>
                  <span>
                    <InlineText field={body} picking={picking} />
                  </span>
                </div>
              </article>
            );
          })}
      </div>
    );
  return null;
}

export function PageContent({ item, picking, embedded }: ContentProps & { embedded?: boolean }) {
  const { kind, section } = item;
  const portfolio = kind === "Hero" || kind === "Profile" || kind === "Contact" || kind === "Work";
  // Portfolio templates own the heading and Work owns its project list. New blocks
  // still use the same section renderer as the editor, including galleries and cards.
  const { document } = section;
  const body = portfolio
    ? {
        ...document,
        content:
          kind === "Work"
            ? document.content.filter((node) => node.kind !== "text")
            : document.content,
        header: undefined,
      }
    : document;
  const preview =
    !portfolio || body.content.length || body.cover || body.footer ? (
      <SectionPreview picking={picking} section={{ ...section, document: body }} />
    ) : null;
  return (
    <>
      {portfolio && <PortfolioHeading item={item} picking={picking} />}
      {preview && !embedded ? <div className={shared.sample}>{preview}</div> : preview}
    </>
  );
}

function PlacementContent({ study, item, open }: Pick<Props, "study" | "open"> & { item: Item }) {
  const { structure } = item;
  const main = <PageContent item={item} picking={study.picking(item.id, open)} />;
  if (!structure) return main;
  const visible = visibleCells(structure.layout.rows, structure.hidden ?? []);
  return (
    <div className={css.composition}>
      <SectionGrid
        axis="rows"
        cells={visible}
        renderCell={({ placementId }) => {
          if (!placementId) return null;
          if (placementId === structure.primary) {
            return (
              <ThemeScope {...previewTheme(readAppearance(item.section, item.appearance))}>
                {main}
              </ThemeScope>
            );
          }
          const section = structure.sections[placementId];
          const theme = readAppearance(section, structure.appearances?.[placementId]);
          return (
            <ThemeScope {...previewTheme(theme)} className={shared.sample}>
              <SectionPreview
                picking={study.picking(item.id, open, placementId)}
                section={section}
              />
            </ThemeScope>
          );
        }}
      />
    </div>
  );
}

function Placement({ study, open, insertAt, item, slot }: Props & { item: Item; slot: Slot }) {
  const { preview, drag } = study;
  const theme = readAppearance(item.section, item.appearance);
  return (
    <ThemeScope
      {...previewTheme(item.structure ? undefined : theme)}
      className={css.placement}
      data-custom={!item.structure && !!(theme.mode || theme.theme)}
      data-kind={item.kind}
      data-padding={item.padding ?? spaceFor(theme, spaceFor(study.page.theme))}
      data-pick={item.id}
      data-selected={!preview && item === study.item}
      {...study.dropZone(slot.id, item.id)}
    >
      {!preview && (
        <>
          <Button
            aria-label={`Edit ${item.kind}`}
            className={css.hit}
            onClick={() => open(item.id)}
            variant="unstyled"
          />
          <Button
            aria-label={`Edit section · ${item.kind}`}
            className={css.quickEdit}
            onClick={() => study.startSection(item)}
            size="sm"
          >
            <Pencil aria-hidden="true" size={13} />
            <span>Edit section</span>
          </Button>
        </>
      )}
      <div className={css.content}>
        <PlacementContent item={item} open={open} study={study} />
      </div>
      {!preview && !drag && !study.part && study.item === item && (
        <CanvasActions
          add={(edge) => insertAt(item.id, edge)}
          columns={study.group?.slots.length === 1}
          hide={() => study.commit(revise(study.page, item.id, { hidden: true }))}
          page
          remove={() => study.commit(revise(study.page, item.id, null), slot.id)}
          rows
        />
      )}
      {!preview && (
        <Button
          aria-label={`Move ${item.kind}`}
          aria-pressed={drag?.type === "move" && drag.id === item.id}
          className={css.grip}
          draggable
          onClick={() => open(item.id)}
          onDragEnd={study.stopDrag}
          onDragStart={(e) => study.startDrag(e, { id: item.id, type: "move" })}
          presentation="icon"
          size="sm"
          title="Drag to move or click for options"
        >
          <GripVertical />
        </Button>
      )}
    </ThemeScope>
  );
}

// The pinned stack is never taller than its own scroll surface.
function Stack({
  study,
  slot,
  pinned,
  children,
}: {
  study: Study;
  slot: Slot;
  pinned: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);
  const { frame } = study;
  // Wait for the parent viewport ref as well as the stack on first mount.
  useEffect(() => {
    const stack = ref.current;
    const viewport = frame.current;
    if (!stack || !viewport || !pinned) return;
    const observer = new ResizeObserver(() =>
      setFits(stack.offsetHeight + 40 <= viewport.clientHeight),
    );
    observer.observe(stack);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [frame, pinned]);
  return (
    <div className={css.stack} data-pick={slot.id} data-pinned={pinned && fits} ref={ref}>
      {children}
    </div>
  );
}

const minimums = new Map();
function Band({ group, study, open, insertAt }: Props & { group: Group }) {
  const { page, phone, preview, commit } = study;
  const [left, right] = group.slots;
  const [pending, setPending] = useState<number>();
  const ratio = pending ?? group.width;
  function width(layout: PageForgeSectionLayout) {
    return Math.min(
      75,
      Math.max(25, Math.round((layout.rows[0].split?.cells[0].weight ?? 0.5) * 100)),
    );
  }
  const cells = group.slots.map((s, i) => ({
    id: s.id,
    weight: (i === 0 ? group.width : 100 - group.width) / 100,
  }));
  const gap = group.gap ?? spaceFor(page.theme);
  return (
    <div
      className={css.band}
      data-gap={gap}
      data-pick={group.id}
      data-selected={!preview && study.group === group && !study.slot}
      data-split={!!right && !phone}
      data-surface={group.surface}
      style={{
        gridTemplateColumns:
          right && !phone ? `minmax(0,${ratio}fr) minmax(0,${100 - ratio}fr)` : undefined,
      }}
    >
      {group.slots.map((slot) => {
        const items = slot.items.filter(
          (item) => !item.hidden || (!preview && study.item === item),
        );
        const name = slotName(page, group, slot);
        return (
          <div
            className={css.column}
            data-selected={!preview && study.slot === slot && !study.item}
            key={slot.id}
            {...study.dropZone(slot.id)}
          >
            <Stack
              pinned={!phone && !!right && slot.id === group.pin && !!items.length}
              slot={slot}
              study={study}
            >
              {items.map((item) =>
                item.hidden ? (
                  <Button
                    key={item.id}
                    onClick={() => commit(revise(page, item.id, { hidden: false }))}
                    variant="outline"
                  >
                    Show hidden {item.kind}
                  </Button>
                ) : (
                  <Placement
                    insertAt={insertAt}
                    item={item}
                    key={item.id}
                    open={open}
                    slot={slot}
                    study={study}
                  />
                ),
              )}
              {!preview && (!items.length || study.drag) && (
                <Button
                  className={css.emptySlot}
                  onClick={() => insertAt(slot.id)}
                  variant="outline"
                >
                  <Plus /> {study.drag ? "Drop here" : `Add to ${name}`}
                </Button>
              )}
            </Stack>
            {slot === left && right && !preview && !phone && (
              <>
                <Divider
                  after={cells[1]}
                  axis="columns"
                  before={cells[0]}
                  commit={(layout) => {
                    setPending(undefined);
                    const value = width(layout);
                    if (value !== group.width)
                      commit(updateGroup(page, group.id, { width: value }), group.id);
                  }}
                  index={0}
                  layout={{
                    rows: [{ id: group.id, split: { axis: "columns", cells }, weight: 1 }],
                    schemaVersion: 1,
                  }}
                  minimums={minimums}
                  preview={(layout) => setPending(layout ? width(layout) : undefined)}
                />
                {pending !== undefined && (
                  <span className={css.ratio}>
                    {ratio} / {100 - ratio}
                  </span>
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SiteHeader({ study }: { study: Study }) {
  const items = study.page.groups
    .flatMap((g) => g.slots.flatMap((s) => s.items))
    .filter((i) => !i.hidden);
  return (
    <div className={css.siteNav}>
      <strong>
        <Asterisk aria-hidden="true" />
        Mira Sato
      </strong>
      <nav aria-label="Portfolio">
        {(["Profile", "Work", "Contact"] as const).map((name) => {
          const item = items.find((i) => i.kind === name);
          return (
            item && (
              <Button
                key={name}
                onClick={() =>
                  study.frame.current
                    ?.querySelector(`[data-pick="${item.id}"]`)
                    ?.scrollIntoView({ block: "start" })
                }
                variant="unstyled"
              >
                {name === "Profile" ? "About" : name}
                {name === "Contact" && <ArrowUpRight size={14} />}
              </Button>
            )
          );
        })}
      </nav>
    </div>
  );
}

export function PageCanvas(props: Props) {
  const { study, insertAt } = props;
  const { frame, phone, page, preview, returnTo, zoom } = study;
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ h: 0, w: 0 });
  useLayoutEffect(() => {
    if (!stage.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setSize({ h: entry.contentRect.height, w: entry.contentRect.width }),
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  // Fit and phone zoom change the scroll range after the first measurement.
  useLayoutEffect(() => {
    const canvas = frame.current;
    const target = returnTo.current;
    if (!size.w || !canvas || !target) return;
    returnTo.current = null;
    canvas.scrollTo({ left: target.left, top: target.top });
    const trigger = canvas.querySelector<HTMLButtonElement>(`[data-pick="${target.id}"] > button`);
    if (!trigger) return;
    trigger.focus({ preventScroll: true });
    const bounds = canvas.getBoundingClientRect();
    const rect = trigger.getBoundingClientRect();
    if (
      rect.bottom <= bounds.top ||
      rect.top >= bounds.bottom ||
      rect.right <= bounds.left ||
      rect.left >= bounds.right
    ) {
      trigger.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [frame, returnTo, size.w]);
  const width = phone ? 390 : Math.min(1440, Math.max(1040, size.w));
  const height = phone ? 844 : Math.max(660, size.h);
  const scale =
    zoom === "Fit"
      ? Math.min(1, size.w / width || 1, phone ? size.h / height || 1 : 1)
      : zoom === "75%"
        ? 0.75
        : 1;
  const style: CSSProperties & { "--canvas-tool-zoom": number } = {
    "--canvas-tool-zoom": 1 / scale,
    height: phone ? height : size.h / scale || height,
    width,
    zoom: scale,
  };
  return (
    <div className={css.stage} ref={stage}>
      <div
        className={css.viewport}
        data-compact-tools={scale < 0.6}
        data-device={phone ? "phone" : "desktop"}
        key={page.id}
        ref={frame}
        style={style}
      >
        <ThemeScope {...previewTheme(page.theme)} className={css.site} mode={study.appearance}>
          <PhotoContext.Provider value={page.photos}>
            <SiteHeader study={study} />
            {page.groups.map((group) => (
              <Band {...props} group={group} key={group.id} />
            ))}
            {!page.groups.length && (
              <div className={css.blank} {...study.dropZone()}>
                <h1>{page.name}</h1>
                {!preview && (
                  <>
                    <Button onClick={() => insertAt(page.id)}>
                      <Plus />
                      Add first section
                    </Button>
                    <Button onClick={() => study.add(makeGroup("split"))} variant="outline">
                      Start with two columns
                    </Button>
                  </>
                )}
              </div>
            )}
            {page.groups.length > 0 && !preview && (
              <div className={css.end} {...(study.drag?.type === "new" ? study.dropZone() : {})}>
                <Button onClick={() => insertAt(page.id)} variant="outline">
                  <Plus />
                  Add section
                </Button>
              </div>
            )}
          </PhotoContext.Provider>
        </ThemeScope>
      </div>
    </div>
  );
}
