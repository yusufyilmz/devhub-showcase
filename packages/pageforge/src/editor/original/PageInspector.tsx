"use client";

import { useState } from "react";

import type { PageForgeAsset, PageForgePlacement, PageForgeSection } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import {
  type ApproveImageAction,
  type GalleryActions,
  GalleryImagesEditor,
} from "./GalleryImagesEditor";
import { PageForgeSectionEditor } from "./section-editor/PageForgeSectionEditor";

export function PageInspector({
  approveImage,
  assets,
  links,
  section,
  placement,
  pages,
  onApply,
  onDirtyChange,
  disabled,
}: {
  approveImage?: ApproveImageAction;
  assets: PageForgeAsset[];
  links: GalleryActions;
  section: PageForgeSection;
  placement: PageForgePlacement;
  pages: { id: string; label: string }[];
  onApply: (section: PageForgeSection, presentation: PageForgePlacement["presentation"]) => boolean;
  onDirtyChange: (dirty: boolean) => void;
  disabled: boolean;
}) {
  const [changes, setChanges] = useState<{
    presentation: PageForgePlacement["presentation"];
    section: PageForgeSection;
  }>();
  const pending = changes ?? { presentation: placement.presentation, section };

  function update(section: PageForgeSection, presentation = pending.presentation) {
    setChanges({ presentation, section });
    onDirtyChange(true);
  }

  return (
    <fieldset className="grid gap-sm" disabled={disabled}>
      <legend className="text-lg font-semibold">Section inspector</legend>
      <PageForgeSectionEditor
        onChange={update}
        pages={pages}
        presentation={pending.presentation}
        section={pending.section}
      />
      {pending.section.kind === "hero" && (
        <HeroImageEditor assets={assets} section={pending.section} update={update} />
      )}
      {pending.section.kind === "gallery" && (
        <GalleryImagesEditor
          approveImage={approveImage}
          assets={assets}
          links={links}
          section={pending.section}
          update={update}
        />
      )}
      <div className="flex flex-wrap gap-xs">
        <Button
          disabled={!changes}
          onClick={() => {
            if (onApply(pending.section, pending.presentation)) {
              setChanges(undefined);
              onDirtyChange(false);
            }
          }}
        >
          Apply section changes
        </Button>
        {changes && (
          <Button
            onClick={() => {
              setChanges(undefined);
              onDirtyChange(false);
            }}
            variant="outline"
          >
            Discard inspector changes
          </Button>
        )}
      </div>
    </fieldset>
  );
}

function HeroImageEditor({
  assets,
  section,
  update,
}: {
  assets: PageForgeAsset[];
  section: Extract<PageForgeSection, { kind: "hero" }>;
  update: (section: PageForgeSection) => void;
}) {
  const available = assets.filter(({ status }) => status !== "revoked");
  const current = section.image;
  return (
    <div className="grid gap-xs">
      <Label className="grid gap-xs">
        Hero image
        <SelectField
          emptyLabel="No image"
          onValueChange={(choice) => {
            const assetId = choice;
            update({
              ...section,
              image: assetId ? { alt: current?.alt ?? "", assetId } : undefined,
            });
          }}
          value={current?.assetId ?? ""}
        >
          {current && !available.some(({ id }) => id === current.assetId) && (
            <SelectItem disabled value={current.assetId}>
              Unavailable image
            </SelectItem>
          )}
          {available.map((asset) => (
            <SelectItem key={asset.id} value={asset.id}>
              {asset.label} ({asset.status})
            </SelectItem>
          ))}
        </SelectField>
      </Label>
      {current && (
        <Label className="grid gap-xs">
          Image description
          <Input
            maxLength={240}
            onChange={(event) =>
              update({ ...section, image: { ...current, alt: event.currentTarget.value } })
            }
            value={current.alt}
          />
        </Label>
      )}
    </div>
  );
}
