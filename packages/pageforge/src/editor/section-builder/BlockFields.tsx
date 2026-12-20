"use client";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgeAsset,
  PageForgeCollectionProjection,
  PageForgeSectionNode,
} from "@internal/types/page";
import { pageForgeSectionBlocks } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Eye, EyeOff } from "@mydevstudio/ui/icons";
import { TextField } from "@mydevstudio/ui/text-field";

import { Choice, StylePicker } from "../shared/DesignFields";
import { BindingFields } from "./BindingFields";
import {
  ActionFields,
  type Dispatch,
  ItemControls,
  MediaFields,
  SwitchField,
} from "./ContentControls";
import { GroupFields } from "./GroupFields";
import { ServiceDetailsField } from "./ServiceLayoutFields";
import { SurfaceFields } from "./SurfaceFields";
import { CountdownFields } from "./TimeFields";

export type BlockFieldProps = {
  collections?: readonly PageForgeCollectionProjection[];
  run: Dispatch;
};
type Collection = Extract<PageForgeSectionNode, { kind: "group" }>["collection"];
function TextOptions({
  node,
  refresh,
}: {
  node: Extract<PageForgeSectionNode, { kind: "text" }>;
  refresh: () => void;
}) {
  const { sectionBindings: inquiryLabels, sectionAuthoring: a } = useMessages().studio;
  return (
    <>
      <CountdownFields key={node.id} node={node} refresh={refresh} />
      {node.inquiry && (
        <>
          <TextField
            label={inquiryLabels.inquiryRecipient}
            onChange={(event) => {
              const value = event.currentTarget.value;
              node.inquiry = value.trim() ? { recipient: value.trim() } : {};
              refresh();
            }}
            value={node.inquiry.recipient ?? ""}
          />
          {pageForgeSectionBlocks.text.shape.inquiry.safeParse(node.inquiry).success ? (
            <p className="text-sm text-muted-foreground">{inquiryLabels.inquiryHelp}</p>
          ) : (
            <p className="text-sm text-destructive" role="alert">
              {inquiryLabels.inquiryInvalid}
            </p>
          )}
        </>
      )}
      <TextField
        label="Subheading"
        onChange={(event) => {
          node.heading = event.currentTarget.value || undefined;
          refresh();
        }}
        value={node.heading ?? ""}
      />
      {!node.binding && (
        <>
          <SwitchField
            checked={node.format === "markdown"}
            label={a.markdown}
            onCheckedChange={(enabled) => {
              node.format = enabled ? "markdown" : undefined;
              refresh();
            }}
          />
          {node.format && <p className="text-sm text-muted-foreground">{a.markdownHelp}</p>}
        </>
      )}
    </>
  );
}
function CopyFields({
  node,
  collection,
  refresh,
}: {
  node: PageForgeSectionNode;
  collection?: Collection;
  refresh: () => void;
}) {
  const { sectionTools: t, sectionAuthoring: a } = useMessages().studio;
  const labels: Partial<Record<NonNullable<Collection>, readonly [string, string, string]>> = {
    facts: [a.label, a.value, a.details],
    metrics: [a.label, a.value, a.source],
    quotes: [a.attribution, a.credit, a.quote],
    steps: [a.step, a.description, a.details],
    timeline: [a.title, a.date, a.details],
  } as const;
  const semantic = collection ? labels[collection] : undefined;
  const body = node.kind === "service" ? node.item : node;
  return (
    <>
      {"title" in body && (
        <TextField
          label={semantic?.[0] ?? a.title}
          onChange={(event) => {
            body.title = event.currentTarget.value;
            refresh();
          }}
          value={body.title}
        />
      )}
      {node.kind === "service" && (
        <TextField
          label={a.description}
          onChange={(event) => {
            node.item.meta = event.currentTarget.value;
            refresh();
          }}
          value={node.item.meta ?? ""}
        />
      )}
      {(node.kind === "service" || node.kind === "card" || node.kind === "text") && (
        <TextField
          className="block w-full rounded-md border bg-background p-sm"
          label={semantic?.[2] ?? t.body}
          onChange={(e) => {
            (node.kind === "service" ? node.item : node).body = e.target.value;
            refresh();
          }}
          textarea
          unstyled
          value={(node.kind === "service" ? node.item : node).body ?? ""}
        />
      )}
      {collection === "steps" && node.kind === "card" && !node.binding && (
        <p className="text-sm text-muted-foreground">{a.codeHelp}</p>
      )}
      {node.kind === "service" && <ServiceDetailsField node={node} refresh={refresh} />}
      {node.kind === "card" && (
        <TextField
          label={semantic?.[1] ?? a.description}
          onChange={(event) => {
            node.description = event.currentTarget.value;
            refresh();
          }}
          value={node.description ?? ""}
        />
      )}
    </>
  );
}

export function NodeFields({
  collection,
  collections,
  run,
  node,
  refresh,
  assets,
}: BlockFieldProps & {
  assets: PageForgeAsset[];
  collection?: Collection;
  node: PageForgeSectionNode;
  refresh: () => void;
}) {
  const { sectionTools: t, sectionAuthoring: a } = useMessages().studio;
  return (
    <fieldset className="grid min-w-0 gap-sm">
      <legend className="capitalize">{node.kind}</legend>
      <StylePicker
        scope={node.kind === "group" ? "group" : "block"}
        theme={node.theme}
        write={(theme) => {
          node.theme = theme;
          refresh();
        }}
      />
      <BindingFields collections={collections} node={node} refresh={refresh} />
      {node.kind === "text" && <TextOptions node={node} refresh={refresh} />}
      <CopyFields collection={collection} node={node} refresh={refresh} />
      {node.kind === "group" && <GroupFields group={node} refresh={refresh} />}
      {(node.kind === "card" || node.kind === "service") && (
        <>
          <SurfaceFields
            kind="card"
            value={node.card}
            write={(value) => {
              node.card = value;
              refresh();
            }}
          />
          <details>
            <summary>{t.media}</summary>
            <MediaFields
              assets={assets}
              media={node.media}
              write={(media) => {
                node.media = media;
                refresh();
              }}
            />
          </details>
          <details>
            <summary>{t.linkSettings}</summary>
            <ActionFields
              card={node.kind === "card"}
              items={node.actions}
              ownerId={node.id}
              refresh={refresh}
              run={run}
            />
          </details>
        </>
      )}
      {node.kind === "media" && (
        <MediaFields
          assets={assets}
          media={node.media}
          required
          write={(media) => {
            if (media) node.media = media;
            refresh();
          }}
        />
      )}
      {node.kind === "video" && (
        <>
          <MediaFields
            assets={assets}
            label={a.poster}
            media={node.poster}
            write={(media) => {
              node.poster = media;
              refresh();
            }}
          />
          <TextField
            label={t.video}
            onChange={(event) => {
              node.youtubeId = event.currentTarget.value;
              refresh();
            }}
            value={node.youtubeId}
          />
        </>
      )}
      {node.kind === "links" && (
        <>
          <Choice
            choices={pageForgeSectionBlocks.links.shape.layout.unwrap().options}
            empty={t.default}
            label={a.linksLayout}
            value={node.layout}
            write={(value) => {
              node.layout = pageForgeSectionBlocks.links.shape.layout.parse(value || undefined);
              refresh();
            }}
          />
          <ActionFields
            items={node.items}
            ownerId={node.id}
            refresh={refresh}
            run={run}
            slot="items"
          />
        </>
      )}
      {(node.kind === "faq" || node.kind === "gallery") && (
        <ListFields assets={assets} node={node} refresh={refresh} run={run} />
      )}
      <Button
        onClick={() => {
          node.enabled = node.enabled === false;
          refresh();
        }}
        variant="outline"
      >
        {node.enabled === false ? <Eye /> : <EyeOff />}
        {node.enabled === false ? "Show" : "Hide"} block
      </Button>
    </fieldset>
  );
}

function ListFields({
  node,
  assets,
  run,
  refresh,
}: {
  node: Extract<PageForgeSectionNode, { kind: "faq" | "gallery" }>;
  assets: PageForgeAsset[];
  run: Dispatch;
  refresh: () => void;
}) {
  const labels = useMessages().studio.sectionLayouts;
  const available = assets.find((a) => a.status !== "revoked");
  const t = useMessages().studio.sectionTools;
  return (
    <>
      <Choice
        choices={pageForgeSectionBlocks[node.kind].shape.layout.options}
        inline
        label={node.kind === "faq" ? labels.faqLayout : labels.galleryLayout}
        labels={labels}
        value={node.layout}
        write={(choice) => {
          if (node.kind === "faq")
            node.layout = pageForgeSectionBlocks.faq.shape.layout.parse(choice);
          else node.layout = pageForgeSectionBlocks.gallery.shape.layout.parse(choice);
          refresh();
        }}
      />
      {node.kind === "faq" &&
        node.items.map((item, index) => (
          <div key={item.id}>
            <TextField
              label="Question"
              onChange={(event) => {
                item.question = event.currentTarget.value;
                refresh();
              }}
              value={item.question}
            />
            <TextField
              label="Answer"
              onChange={(event) => {
                item.answer = event.currentTarget.value;
                refresh();
              }}
              value={item.answer}
            />
            <details>
              <summary>{t.media}</summary>
              <MediaFields
                assets={assets}
                media={item.media}
                write={(media) => {
                  item.media = media;
                  refresh();
                }}
              />
            </details>
            <details>
              <summary>{t.linkSettings}</summary>
              <ActionFields
                items={item.links}
                ownerId={item.id}
                refresh={refresh}
                run={run}
                slot="links"
              />
            </details>
            <ItemControls count={node.items.length} index={index} item={item} run={run} />
          </div>
        ))}
      {node.kind === "faq" && (
        <Button
          onClick={() =>
            run([
              {
                index: node.items.length,
                item: { answer: "", id: crypto.randomUUID(), question: t.newQuestion },
                ownerId: node.id,
                slot: "items",
                type: "insert-item",
              },
            ])
          }
          variant="outline"
        >
          {t.addFaq}
        </Button>
      )}
      {node.kind === "gallery" &&
        node.images.map((item, index) => (
          <div key={item.id}>
            <MediaFields
              assets={assets}
              media={item}
              required
              write={(media) => {
                if (media) Object.assign(item, media);
                refresh();
              }}
            />
            <ItemControls count={node.images.length} index={index} item={item} run={run} />
          </div>
        ))}
      {node.kind === "gallery" && available && (
        <Button
          onClick={() =>
            run([
              {
                index: node.images.length,
                item: { alt: available.label, assetId: available.id, id: crypto.randomUUID() },
                ownerId: node.id,
                slot: "images",
                type: "insert-item",
              },
            ])
          }
          variant="outline"
        >
          {t.addPhoto}
        </Button>
      )}
    </>
  );
}
