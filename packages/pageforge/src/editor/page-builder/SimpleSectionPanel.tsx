import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgePageDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { SlidersHorizontal } from "@mystudio/ui/icons";
import { Switch } from "@mystudio/ui/switch";
import { TextField } from "@mystudio/ui/text-field";

import { sectionName } from "../../document/pages/editor";
import type { SectionAssistant } from "../section-builder/SectionProposalReview";
import { ServiceLayoutFields } from "../section-builder/ServiceLayoutFields";
import { SimpleAskAi, SimpleAskAiText } from "./SimpleAskAi";

type Section = PageForgePageDraft["sections"][number];
type Group = Extract<PageForgeSectionNode, { kind: "group" }>;

const layouts = ["stack", "row", "grid", "split", "masonry"] as const;

function Layout({ group, refresh }: { group: Group; refresh: () => void }) {
  const t = useMessages().studio.sectionTools.simpleEditor;
  return (
    <>
      <ServiceLayoutFields
        group={group}
        onChange={(collection) => {
          group.collection = collection;
          refresh();
        }}
      />
      {!group.collection && group.children.length > 1 && (
        <fieldset className="flex flex-wrap gap-xs">
          <legend className="mb-xs">{t.layout}</legend>
          {layouts.map((layout) => (
            <Button
              aria-pressed={group.layout === layout}
              key={layout}
              onClick={() => {
                group.layout = layout;
                group.leftPercent = undefined;
                refresh();
              }}
              size="sm"
              variant={group.layout === layout ? "default" : "outline"}
            >
              {t.layouts[layout]}
            </Button>
          ))}
        </fieldset>
      )}
    </>
  );
}

export type SimpleSectionPanelProps = {
  section?: Section;
  visible: boolean;
  setVisible: (visible: boolean) => void;
  preview: (section: Section) => void;
  assistant?: SectionAssistant;
  revision: number;
  theme?: PageForgeSectionTheme;
  /** Opens every other setting of the section. */
  more: () => void;
};

/** The few things most owners change, beside the page. */
export function SimpleSectionPanel(props: SimpleSectionPanelProps) {
  const { section, visible, setVisible, preview, assistant, revision, more } = props;
  const t = useMessages().studio.sectionTools.simpleEditor;
  if (!section)
    return (
      <section aria-label={t.options} data-simple-panel="">
        <p>{t.hint}</p>
      </section>
    );
  const draft = structuredClone(section);
  const doc = draft.document;
  const refresh = () => preview(draft);
  const composed = doc.kind === "composition" ? doc : undefined;
  // The first button with its own text, in the header or else the footer.
  const button = [composed?.header, composed?.footer]
    .flatMap((region) => region?.actions ?? [])
    .flatMap((item) => (item.kind === "studio-button" ? [item] : []))[0];
  const group = composed?.content.find((node) => node.kind === "group");
  return (
    <section aria-label={t.options} data-simple-panel="">
      <h2>{sectionName(section)}</h2>
      {composed && (
        <>
          <TextField
            label={t.heading}
            onChange={(event) => {
              composed.header = {
                ...composed.header,
                title: event.currentTarget.value || undefined,
              };
              refresh();
            }}
            value={composed.header?.title ?? ""}
          />
          {assistant && (
            <SimpleAskAi
              assistant={assistant}
              key={`${section.id}-title`}
              onApply={preview}
              revision={revision}
              section={{ document: composed, id: section.id }}
            />
          )}
          <TextField
            label={t.intro}
            onChange={(event) => {
              composed.header = { ...composed.header, description: event.currentTarget.value };
              refresh();
            }}
            rows={3}
            textarea
            value={composed.header?.description ?? ""}
          />
          {assistant && (
            <SimpleAskAi
              assistant={assistant}
              field="description"
              key={`${section.id}-description`}
              onApply={preview}
              revision={revision}
              section={{ document: composed, id: section.id }}
            />
          )}
          {button && (
            <TextField
              label={t.button}
              onChange={(event) => {
                button.label = event.currentTarget.value;
                refresh();
              }}
              value={button.label}
            />
          )}
          {group && <Layout group={group} refresh={refresh} />}
        </>
      )}
      <div className="flex items-center justify-between gap-sm">
        <span aria-hidden="true">{t.show}</span>
        <Switch aria-label={t.show} checked={visible} onCheckedChange={setVisible} />
      </div>
      {assistant && composed && (
        <SimpleAskAiText
          assistant={assistant}
          onApply={preview}
          revision={revision}
          section={{ document: composed, id: section.id }}
        />
      )}
      <Button onClick={more} variant="outline">
        <SlidersHorizontal />
        {t.more}
      </Button>
    </section>
  );
}
