import { useState } from "react";

import {
  acceptSectionProposal,
  reviewSectionProposal,
  type SectionCommand,
  type SectionHost,
  type SectionProposal,
  sectionCapabilities,
} from "@internal/pageforge/sections";
import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";
import { AgentCompanion } from "@mydevstudio/ui/agent-companion";
import { AssistantProposal } from "@mydevstudio/ui/assistant-proposal";
import { Button } from "@mydevstudio/ui/button";

import { Choices } from "./Choices";
import { allocate, artwork } from "./fixtures";
import { LayoutSample, VisualPicker } from "./InspectorControls";

type Group = Extract<PageForgeSectionNode, { kind: "group" }>;
type Props = {
  section: PageForgeSectionDraft;
  edit: (command: SectionCommand) => void;
  placement: string;
  apply: (section: PageForgeSectionDraft) => void;
};
const demo = { ownerId: allocate(), pageId: allocate(), revision: 1, siteId: allocate() };

function GapSuggestion({
  section,
  group,
  placement,
  apply,
}: {
  section: PageForgeSectionDraft;
  group: Group;
  placement: string;
  apply: (next: PageForgeSectionDraft) => void;
}) {
  const [proposal, setProposal] = useState<SectionProposal>();
  const gap = group.gap ?? 24;
  const suggested = gap === 32 ? 24 : 32;
  const host: SectionHost = {
    assets: Object.keys(artwork),
    collections: [],
    commands: ["layout"],
    pages: [],
    target: { ...demo, placementId: placement, sectionId: section.id, selection: group.id },
  };
  function review() {
    setProposal(
      reviewSectionProposal(host, section, {
        commands: [
          { id: group.id, settings: { gap: suggested, layout: group.layout }, type: "layout" },
        ],
        registryVersion: sectionCapabilities.version,
        requestId: allocate(),
        schemaVersion: sectionCapabilities.schemaVersion,
        target: host.target,
      }),
    );
  }
  return (
    <div className="grid gap-s">
      <div className="flex items-center gap-s">
        <AgentCompanion onOpen={review} placement="inline" size={44} />
        <div>
          <Button onClick={review} size="sm" variant="ghost">
            Suggest spacing
          </Button>
          <p className="text-xs text-muted-foreground">Local AI example</p>
        </div>
      </div>
      {proposal && (
        <AssistantProposal
          currentCopy={`${gap} px`}
          layout="stacked-comparison"
          onApply={() => {
            apply(acceptSectionProposal(host, section, proposal));
            setProposal(undefined);
          }}
          onDiscard={() => setProposal(undefined)}
          suggestedCopy={`${suggested} px`}
          title="Group spacing"
        />
      )}
    </div>
  );
}

export function ContentSettings(props: Props) {
  const { section, edit } = props;
  const { content } = section.document;
  const groups = content.filter((node) => node.kind === "group");
  const [active, setActive] = useState<string>();
  const group = groups.find((g) => g.id === active) ?? groups.at(-1);
  if (!group)
    return (
      <p className="text-xs text-muted-foreground">
        Choose Layouts in the content library to arrange a group of cards.
      </p>
    );
  function change(settings: Partial<Extract<SectionCommand, { type: "layout" }>["settings"]>) {
    if (group)
      edit({ id: group.id, settings: { layout: group.layout, ...settings }, type: "layout" });
  }
  return (
    <>
      <div className="grid gap-sm">
        {groups.length > 1 && (
          <Choices
            choose={(v) => setActive(groups[Number(v) - 1].id)}
            name="Group"
            options={groups.map((_, i) => String(i + 1))}
            value={String(groups.indexOf(group) + 1)}
          />
        )}
        <VisualPicker
          choose={(layout) => change({ layout })}
          name="Layout"
          options={["stack", "row", "grid", "split"] as const}
          preview={(layout) => <LayoutSample layout={layout} />}
          value={group.layout}
        />
        <Choices
          choose={(v) => change({ gap: Number(v) as Group["gap"] })}
          name="Gap · px"
          options={["8", "16", "24", "32"] as const}
          value={String(group.gap ?? 24)}
        />
        <Choices
          choose={(alignment) => change({ alignment })}
          name="Alignment"
          options={["left", "center", "right"] as const}
          value={group.alignment ?? "left"}
        />
        <Choices
          choose={(smallScreens) => change({ smallScreens })}
          name="On small screens"
          options={["stack", "keep"] as const}
          value={group.smallScreens ?? "stack"}
        />
      </div>
      <GapSuggestion
        apply={props.apply}
        group={group}
        key={JSON.stringify([section, group.id])}
        placement={props.placement}
        section={section}
      />
    </>
  );
}
