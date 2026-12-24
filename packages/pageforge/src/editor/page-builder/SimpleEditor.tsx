import { useMessages } from "@internal/config/i18n/react";
import type { PageForgePageDraft } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";

import { pageEditor } from "../../document/pages/editor";
import type { Update } from "./PagePanels";
import { SimpleSectionPanel, type SimpleSectionPanelProps } from "./SimpleSectionPanel";
import { SimpleSections } from "./SimpleSections";
import { reorderSections } from "./section-order";

export type SimpleTab = "preview" | "sections" | "edit";

/** The section list and short panel. The canvas sits between them. */
export function SimpleEditor({
  page,
  busy,
  change,
  open,
  add,
  pageOptions,
  tab,
  setTab,
  ...panel
}: Omit<SimpleSectionPanelProps, "visible" | "setVisible"> & {
  page: PageForgePageDraft;
  busy: boolean;
  change: (update: Update) => void;
  open: (sectionId: string) => void;
  add: () => void;
  pageOptions: () => void;
  tab: SimpleTab;
  setTab: (tab: SimpleTab) => void;
}) {
  const t = useMessages().studio.sectionTools.simpleEditor;
  const { section } = panel;
  function setVisible(sectionId: string, visible: boolean) {
    change((draft) => {
      const placement = pageEditor.placementFor(draft, sectionId);
      if (placement) placement.visible = visible;
    });
  }
  return (
    <>
      <div data-simple-tabs="">
        <fieldset aria-label={t.view} className="flex w-full gap-xs">
          {(["preview", "sections", "edit"] as const).map((value) => (
            <Button
              aria-pressed={tab === value}
              className="flex-1"
              key={value}
              onClick={() => setTab(value)}
              variant={tab === value ? "default" : "outline"}
            >
              {t[value]}
            </Button>
          ))}
        </fieldset>
      </div>
      <SimpleSections
        add={add}
        disabled={busy}
        open={(sectionId) => {
          setTab("edit");
          open(sectionId);
        }}
        options={pageOptions}
        page={page}
        reorder={(ids) => {
          const edit = reorderSections(page, ids);
          if (edit) change(edit);
        }}
        selected={section?.id}
        setVisible={setVisible}
      />
      <SimpleSectionPanel
        {...panel}
        setVisible={(visible) => section && setVisible(section.id, visible)}
        visible={!section || !!pageEditor.placementFor(page, section.id)?.visible}
      />
    </>
  );
}
