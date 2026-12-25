"use client";

import { useContext, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgePageDraft as Page, PageForgeAsset } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Checkbox } from "@mystudio/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@mystudio/ui/dialog";
import { SelectField, SelectItem } from "@mystudio/ui/select";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import { portfolioStarter } from "../../catalog/templates/portfolio-starters";
import {
  captureDestination,
  insertTemplateSections,
  reviewTemplateSections,
  templateSections,
} from "../../catalog/templates/template-sections";
import { pageForgeStarters, pageForgeTemplateKey } from "../../catalog/templates/templates";
import { resolveBuilderTheme } from "../../document/pages";
import { sectionName } from "../../document/pages/editor";
import type { InsertTarget } from "../../document/pages/group-edits";
import { PageForgeSectionView } from "../../renderer/PageComposition";
import { scopeProps } from "../../renderer/theme";
import { ThemeParents } from "../shared/DesignFields";

type Props = {
  page: Page;
  target?: InsertTarget;
  assets: PageForgeAsset[];
  assetUrl: (id: string) => string;
  busy: boolean;
  onApply: (update: (draft: Page) => void) => boolean;
};

function useDestinations(page: Page, initial?: InsertTarget) {
  const { templateSections: t, sectionTools } = useMessages().studio;
  const [destination, setDestination] = useState(() => captureDestination(page, initial));
  const options: { value?: InsertTarget; label: string }[] = [{ label: t.append }];
  for (const [i, row] of page.document.groups.entries()) {
    const rowName = `${sectionTools.moveRow} ${i + 1}`;
    if (initial && initial.side !== "inside" && initial.rowId === row.id) {
      options.push({ label: `${rowName} · ${t[initial.side]}`, value: initial });
    }
    for (const [j, slot] of row.slots.entries()) {
      const column =
        row.slots.length === 1 ? t.single : j ? sectionTools.columnRight : sectionTools.columnLeft;
      options.push({
        label: `${rowName} · ${column} · ${sectionTools.columnEnd}`,
        value: { rowId: row.id, side: "inside", slotId: slot.id },
      });
    }
  }
  const { target } = destination;
  const row = page.document.groups.find((g) => g.id === target?.rowId);
  const slot =
    target?.side === "inside" ? row?.slots.find((s) => s.id === target.slotId) : undefined;
  const parent = useContext(ThemeParents);
  const theme = resolveBuilderTheme(
    parent?.site,
    page.document.theme,
    target && ["inside", "left", "right"].includes(target.side) ? row?.theme : undefined,
    slot?.theme,
  );
  const key = (position?: InsertTarget) =>
    !position ? "end" : position.side === "inside" ? position.slotId : position.side;
  const field = (
    <SelectField
      label={`${t.destination} · ${page.document.title}`}
      onValueChange={(value) => {
        const option = options.find((o) => key(o.value) === value);
        if (option) setDestination(captureDestination(page, option.value));
      }}
      value={key(target)}
    >
      {options.map((o) => (
        <SelectItem key={key(o.value)} value={key(o.value)}>
          {o.label}
        </SelectItem>
      ))}
    </SelectField>
  );
  return { destination, field, theme };
}

function TemplateReview({
  page,
  target,
  assets,
  assetUrl,
  busy,
  onApply,
  close,
}: Props & { close: () => void }) {
  const { templateSections: t, sectionTools } = useMessages().studio;
  const [starter, setStarter] = useState<(typeof pageForgeStarters)[number]>(portfolioStarter);
  const [selected, setSelected] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const { destination, field, theme } = useDestinations(page, target);
  const approved = assets.filter((a) => a.status === "approved").map((a) => a.id);
  const request = { destination, selected, starter };
  const review = reviewTemplateSections(page, request, approved);
  const items = templateSections(starter);

  function apply() {
    const changed = onApply((draft) => {
      Object.assign(draft, insertTemplateSections(draft, request, approved));
    });
    if (changed) close();
    else setFailed(true);
  }

  return (
    <DialogContent
      actions={
        <>
          <DialogClose asChild>
            <Button variant="outline">{sectionTools.combineCancel}</Button>
          </DialogClose>
          <Button disabled={busy || !review.valid} onClick={apply}>
            {t.apply}
          </Button>
        </>
      }
      bodyClassName="grid gap-md min-w-0 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
      className="max-w-6xl"
      description={t.help}
      size="lg"
      title={t.open}
    >
      <div className="grid min-w-0 content-start gap-sm">
        <SelectField
          label={t.starter}
          onValueChange={(value) => {
            const next = pageForgeStarters.find((s) => pageForgeTemplateKey(s) === value);
            if (!next) return;
            setStarter(next);
            setSelected([]);
            setFailed(false);
          }}
          value={pageForgeTemplateKey(starter)}
        >
          {pageForgeStarters.map((s) => (
            <SelectItem key={pageForgeTemplateKey(s)} value={pageForgeTemplateKey(s)}>
              {s.label}
            </SelectItem>
          ))}
        </SelectField>
        {field}
        <div className="grid min-w-0 gap-xs md:max-h-[45dvh] md:overflow-auto">
          {items.map(({ section, title }) => {
            const checked = selected.includes(section.id);
            return (
              <label
                className="flex min-w-0 cursor-pointer items-center gap-sm rounded-md border p-sm has-[[data-state=checked]]:border-primary"
                key={section.id}
              >
                <Checkbox
                  aria-label={sectionName(section)}
                  checked={checked}
                  onCheckedChange={(value) => {
                    setFailed(false);
                    setSelected((current) =>
                      value ? [...current, section.id] : current.filter((id) => id !== section.id),
                    );
                  }}
                />
                <span className="grid min-w-0">
                  <small className="text-muted-foreground">{title}</small>
                  <span className="wrap-anywhere">{sectionName(section)}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-sm">
        <p aria-live="polite" className="font-medium">
          {t.preview} · {selected.length}
        </p>
        {review.stale && <p role="alert">{t.stale}</p>}
        {(failed || review.full) && <p role="alert">{t.full}</p>}
        {!!review.links.length && (
          <p role="alert">
            {t.links} {review.links.join(", ")}
          </p>
        )}
        {!!review.media.length && (
          <p role="alert">
            {t.media} {review.media.join(", ")}
          </p>
        )}
        {!selected.length && <p className="text-muted-foreground">{t.empty}</p>}
        <div className="max-h-[55dvh] min-w-0 overflow-auto rounded-lg">
          <ThemeScopeProvider
            {...scopeProps(theme)}
            className="grid min-w-0 bg-background text-foreground"
            inert
          >
            {review.entries.map(({ section, placement }) => (
              <PageForgeSectionView
                assetUrl={(id) => (approved.includes(id) ? assetUrl(id) : undefined)}
                hrefForPage={() => "#"}
                key={section.id}
                mediaPlaceholders
                placement={placement}
                section={section.document}
              />
            ))}
          </ThemeScopeProvider>
        </div>
      </div>
    </DialogContent>
  );
}

export function TemplateSections(props: Props) {
  const t = useMessages().studio.templateSections;
  const [open, setOpen] = useState(false);
  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button disabled={props.busy} type="button" variant="outline">
          {t.open}
        </Button>
      </DialogTrigger>
      {open && <TemplateReview {...props} close={() => setOpen(false)} />}
    </Dialog>
  );
}
