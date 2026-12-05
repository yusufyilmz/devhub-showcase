"use client";

import { useState } from "react";

import type { PageForgeAsset } from "@shared/lib/repositories/pageforge-releases";
import type { PageForgePlacement, PageForgeSection } from "@shared/lib/schemas/pageforge";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui/native-select";
import { PageForgeSectionEditor } from "@shared/ui/pageforge";

import { type ApproveImageAction, GalleryImagesEditor } from "./gallery-images-editor";

export function PageInspector({
  approveImage,
  assets,
  siteId,
  section,
  placement,
  pages,
  onApply,
  onDirtyChange,
  disabled,
}: {
  approveImage?: ApproveImageAction;
  assets: PageForgeAsset[];
  siteId: string;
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
          section={pending.section}
          siteId={siteId}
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
        <NativeSelect
          onChange={(event) => {
            const assetId = event.currentTarget.value;
            update({
              ...section,
              image: assetId ? { alt: current?.alt ?? "", assetId } : undefined,
            });
          }}
          value={current?.assetId ?? ""}
        >
          <option value="">No image</option>
          {current && !available.some(({ id }) => id === current.assetId) && (
            <option disabled value={current.assetId}>
              Unavailable image
            </option>
          )}
          {available.map((asset) => (
            <option key={asset.id} value={asset.id}>
              {asset.label} ({asset.status})
            </option>
          ))}
        </NativeSelect>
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
