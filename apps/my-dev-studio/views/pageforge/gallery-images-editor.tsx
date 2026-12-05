"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import type { PageForgeAsset } from "@shared/lib/repositories/pageforge-releases";
import {
  type PageForgeGalleryImage,
  type PageForgeGallerySection,
  pageForgeGalleryLimits,
} from "@shared/lib/schemas/pageforge";
import { Badge } from "@shared/ui/badge";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { StudioButton } from "@shared/ui/studio-button";

import { draftAssetPath, sitePath } from "@/services/pageforge/builder-paths";

export type ApproveImageAction = (
  assetId: string,
  approved: boolean,
) => Promise<{ ok: true } | { ok: false; error: string }>;

const uploadMessages: Record<string, string> = {
  capacity: "Your image allowance is full. Remove unused images in Site images first.",
  invalid: "Upload failed. Use a PNG, JPEG or WebP under 2 MB.",
  paused: "Image uploads are temporarily paused.",
};

function labelFor(file: File) {
  return (
    file.name
      .replace(/\.[^.]+$/, "")
      .trim()
      .slice(0, 120) || "Gallery image"
  );
}

export function GalleryImagesEditor({
  approveImage,
  siteId,
  assets,
  section,
  update,
}: {
  approveImage?: ApproveImageAction;
  siteId: string;
  assets: PageForgeAsset[];
  section: PageForgeGallerySection;
  update: (section: PageForgeGallerySection) => void;
}) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string>();
  const [approving, startApproval] = useTransition();
  const byId = new Map(assets.map((asset) => [asset.id, asset]));
  const images = section.images;
  const full = images.length >= pageForgeGalleryLimits.images;
  const used = new Set(images.map(({ assetId }) => assetId));
  const available = assets.filter(({ id, status }) => status !== "revoked" && !used.has(id));
  const pending = images.filter(({ assetId }) => byId.get(assetId)?.status === "pending");

  const setImages = (next: PageForgeGalleryImage[]) => update({ ...section, images: next });
  const add = (added: PageForgeGalleryImage[]) =>
    setImages([...images, ...added].slice(0, pageForgeGalleryLimits.images));
  function move(from: number, to: number) {
    const next = [...images];
    const [entry] = next.splice(from, 1);
    if (!entry) return;
    next.splice(to, 0, entry);
    setImages(next);
  }

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setMessage(undefined);
    const added: PageForgeGalleryImage[] = [];
    for (const file of Array.from(files).slice(0, pageForgeGalleryLimits.images - images.length)) {
      const form = new FormData();
      form.set("requestId", crypto.randomUUID());
      form.set("label", labelFor(file));
      form.set("image", file);
      const response = await fetch(`/api/studio/sites/${siteId}/assets`, {
        body: form,
        headers: { accept: "application/json" },
        method: "POST",
      }).catch(() => undefined);
      const body = (await response?.json().catch(() => undefined)) as
        | { result?: string; assetId?: string }
        | undefined;
      if (body?.result !== "uploaded" || !body.assetId) {
        setMessage(uploadMessages[body?.result ?? "invalid"] ?? uploadMessages.invalid);
        break;
      }
      added.push({ alt: labelFor(file), assetId: body.assetId });
    }
    if (added.length) {
      add(added);
      setMessage(
        `${added.length} image${added.length === 1 ? "" : "s"} uploaded. Approve them before publishing.`,
      );
      router.refresh();
    }
    setUploading(false);
  }

  function approve(ids: string[]) {
    startApproval(async () => {
      for (const id of ids) {
        const result = approveImage ? await approveImage(id, true) : { ok: false };
        if (!result.ok) {
          setMessage("Approval failed. Try again from Site images.");
          break;
        }
      }
      router.refresh();
    });
  }

  return (
    <fieldset className="grid gap-sm">
      <legend className="font-semibold">Gallery images</legend>
      {message && (
        <p className="text-muted-foreground text-sm" role="status">
          {message}
        </p>
      )}
      {images.length === 0 && (
        <p className="text-muted-foreground text-sm">
          No images yet. Upload new photos or add images you already uploaded.
        </p>
      )}
      <ol className="grid gap-sm">
        {images.map((image, position) => {
          const asset = byId.get(image.assetId);
          const occurrence = images
            .slice(0, position)
            .filter(({ assetId }) => assetId === image.assetId).length;
          return (
            <li
              className="grid grid-cols-[4.5rem_1fr] gap-sm rounded-lg border border-border p-sm"
              key={`${image.assetId}#${occurrence}`}
            >
              <div className="relative size-18 overflow-hidden rounded-md bg-muted">
                {asset && asset.status !== "revoked" && (
                  <Image
                    alt=""
                    className="object-cover"
                    fill
                    sizes="72px"
                    src={draftAssetPath(siteId, image.assetId)}
                    unoptimized
                  />
                )}
              </div>
              <div className="grid min-w-0 gap-xs">
                <div className="flex flex-wrap items-center gap-xs">
                  <span className="truncate text-sm font-medium">
                    {asset?.label ?? "Unavailable image"}
                  </span>
                  {!asset || asset.status === "revoked" ? (
                    <Badge variant="destructive">Unavailable</Badge>
                  ) : asset.status === "pending" ? (
                    <Badge variant="outline">Needs approval</Badge>
                  ) : null}
                </div>
                <Label className="grid gap-xs text-sm">
                  Image description (alt text)
                  <Input
                    maxLength={pageForgeGalleryLimits.alt}
                    onChange={(event) =>
                      setImages(
                        images.map((entry, index) =>
                          index === position ? { ...entry, alt: event.currentTarget.value } : entry,
                        ),
                      )
                    }
                    value={image.alt}
                  />
                </Label>
                <Label className="grid gap-xs text-sm">
                  Caption
                  <Input
                    maxLength={pageForgeGalleryLimits.caption}
                    onChange={(event) =>
                      setImages(
                        images.map((entry, index) =>
                          index === position
                            ? { ...entry, caption: event.currentTarget.value || undefined }
                            : entry,
                        ),
                      )
                    }
                    value={image.caption ?? ""}
                  />
                </Label>
                <div className="flex flex-wrap gap-xs">
                  <Button
                    disabled={position === 0}
                    onClick={() => move(position, position - 1)}
                    size="sm"
                    variant="ghost"
                  >
                    Move up
                  </Button>
                  <Button
                    disabled={position === images.length - 1}
                    onClick={() => move(position, position + 1)}
                    size="sm"
                    variant="ghost"
                  >
                    Move down
                  </Button>
                  <Button
                    onClick={() => setImages(images.filter((_entry, index) => index !== position))}
                    size="sm"
                    variant="ghost"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {pending.length > 0 && approveImage && (
        <div className="flex flex-wrap items-center gap-xs rounded-lg bg-muted p-sm text-sm">
          <span>
            {pending.length} image{pending.length === 1 ? "" : "s"} must be approved before you
            publish.
          </span>
          <Button
            disabled={approving}
            onClick={() => approve(pending.map(({ assetId }) => assetId))}
            size="sm"
            variant="outline"
          >
            {approving ? "Approving…" : "Approve for publishing"}
          </Button>
        </div>
      )}
      <Label className="grid gap-xs">
        Upload new photos
        <Input
          accept="image/png,image/jpeg,image/webp"
          disabled={uploading || full}
          multiple
          onChange={(event) => {
            const input = event.currentTarget;
            upload(input.files).finally(() => {
              input.value = "";
            });
          }}
          type="file"
        />
      </Label>
      {uploading && (
        <p className="text-muted-foreground text-sm" role="status">
          Uploading…
        </p>
      )}
      {available.length > 0 && (
        <div className="grid gap-xs">
          <div className="flex flex-wrap items-center justify-between gap-xs">
            <span className="text-sm font-medium">Add from site images</span>
            <Button
              disabled={full}
              onClick={() => add(available.map(({ id, label }) => ({ alt: label, assetId: id })))}
              size="sm"
              variant="ghost"
            >
              Add all
            </Button>
          </div>
          <ul className="grid grid-cols-4 gap-xs">
            {available.map((asset) => (
              <li key={asset.id}>
                <StudioButton
                  aria-label={`Add ${asset.label}`}
                  className="relative block aspect-square w-full overflow-hidden rounded-md bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
                  disabled={full}
                  onClick={() => add([{ alt: asset.label, assetId: asset.id }])}
                  title={asset.label}
                  type="button"
                  variant="unstyled"
                >
                  <Image
                    alt=""
                    className="object-cover"
                    fill
                    sizes="80px"
                    src={draftAssetPath(siteId, asset.id)}
                    unoptimized
                  />
                </StudioButton>
              </li>
            ))}
          </ul>
        </div>
      )}
      <StudioButton href={`${sitePath(siteId)}#images`} variant="link">
        Manage all site images
      </StudioButton>
    </fieldset>
  );
}
