import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeAsset } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";

import { type InlineAnchor, InlinePopover } from "./InlinePopover";

export type InlineImagePickerProps = {
  anchor: InlineAnchor;
  assets: readonly PageForgeAsset[];
  assetUrl: (id: string) => string;
  /** The photo shown now. */
  current: string;
  choose: (asset: PageForgeAsset) => void;
  close: () => void;
};

export function InlineImagePicker(props: InlineImagePickerProps) {
  const { anchor, assets, assetUrl, current, choose, close } = props;
  const t = useMessages().studio.sectionTools.inlineEditing;
  return (
    <InlinePopover anchor={anchor} close={close} title={t.replaceImage}>
      <div className="grid max-h-64 grid-cols-3 gap-xs overflow-y-auto p-1">
        {assets
          .filter((asset) => asset.status !== "revoked")
          .map((asset) => (
            <button
              aria-label={asset.label}
              aria-pressed={asset.id === current}
              className="aspect-square cursor-pointer overflow-hidden rounded-md outline-2 outline-transparent outline-offset-1 focus-visible:outline-ring aria-pressed:outline-primary"
              key={asset.id}
              onClick={() => {
                if (asset.id !== current) choose(asset);
                close();
              }}
              title={asset.label}
              type="button"
            >
              {/* biome-ignore lint/performance/noImgElement: thumbnails of private drafts, which the host serves. */}
              <img alt="" className="size-full object-cover" src={assetUrl(asset.id)} />
            </button>
          ))}
      </div>
      <div className="flex justify-end">
        <Button onClick={close} size="sm" variant="ghost">
          {t.cancel}
        </Button>
      </div>
    </InlinePopover>
  );
}
