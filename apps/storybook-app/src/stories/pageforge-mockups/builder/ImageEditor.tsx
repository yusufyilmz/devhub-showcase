import styles from "./imageEditor.module.css";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import { type PageForgeSectionNode, pageForgeGalleryLimits } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@mydevstudio/ui/dialog";
import { FileUpload } from "@mydevstudio/ui/file-upload";
import { Check, Pencil, RotateCcw } from "@mydevstudio/ui/icons";
import { Input } from "@mydevstudio/ui/input";
import { Slider } from "@mydevstudio/ui/slider";

import { allocate, artwork, images, type Photo, type Sheet } from "./fixtures";
import type { Picking } from "./InlineText";

type ImageItem = Extract<PageForgeSectionNode, { kind: "gallery" }>["images"][number];
export const PhotoContext = createContext<Sheet["photos"]>(undefined);
const centered = { x: 50, y: 50, zoom: 100 };

function usePhotoUrl(file?: File) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (!file) return;
    const source = URL.createObjectURL(file);
    setUrl(source);
    return () => URL.revokeObjectURL(source);
  }, [file]);
  return file ? url : undefined;
}

function Picture({ image, photo }: { image: ImageItem; photo: Photo }) {
  const url = usePhotoUrl(photo.file);
  const position = `${photo.x}% ${photo.y}%`;
  return (
    // biome-ignore lint/performance/noImgElement: This Vite story displays local object URLs and measures the decoded image for dragging.
    <img
      alt={image.alt}
      className={styles.picture}
      draggable={false}
      src={photo.file ? url : artwork[image.assetId]}
      style={{
        objectPosition: position,
        transform: `scale(${photo.zoom / 100})`,
        transformOrigin: position,
      }}
    />
  );
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));
type CropProps = { image: ImageItem; photo: Photo; change: (value: Photo) => void };
function Crop({ image, photo, change }: CropProps) {
  const start = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
    dx: number;
    dy: number;
  } | null>(null);
  return (
    <div className="grid gap-sm">
      <button
        aria-description="Drag or press arrow keys to move the image. Press Enter to center it."
        aria-label="Reposition image"
        className={styles.crop}
        onClick={(event) => {
          if (!event.detail) change({ ...photo, x: 50, y: 50 });
        }}
        onKeyDown={(event) => {
          const arrows: Record<string, number[]> = {
            ArrowDown: [0, -5],
            ArrowLeft: [5, 0],
            ArrowRight: [-5, 0],
            ArrowUp: [0, 5],
          };
          const step = arrows[event.key];
          if (!step) return;
          event.preventDefault();
          change({ ...photo, x: clamp(photo.x + step[0]), y: clamp(photo.y + step[1]) });
        }}
        onLostPointerCapture={() => {
          start.current = null;
        }}
        onPointerDown={(event) => {
          const frame = event.currentTarget;
          const img = frame.querySelector("img");
          if (!img?.naturalWidth || !event.isPrimary) return;
          frame.setPointerCapture(event.pointerId);
          const box = frame.getBoundingClientRect();
          const scale =
            (Math.max(box.width / img.naturalWidth, box.height / img.naturalHeight) * photo.zoom) /
            100;
          start.current = {
            dx: img.naturalWidth * scale - box.width,
            dy: img.naturalHeight * scale - box.height,
            left: photo.x,
            top: photo.y,
            x: event.clientX,
            y: event.clientY,
          };
        }}
        onPointerMove={(event) => {
          const from = start.current;
          if (!from || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
          change({
            ...photo,
            x:
              from.dx > 0.5
                ? clamp(from.left - (100 * (event.clientX - from.x)) / from.dx)
                : from.left,
            y:
              from.dy > 0.5
                ? clamp(from.top - (100 * (event.clientY - from.y)) / from.dy)
                : from.top,
          });
        }}
        type="button"
      >
        <Picture image={image} photo={photo} />
      </button>
      <div className="flex items-center justify-between gap-xs text-sm">
        <span className="font-medium tabular-nums">Crop · {photo.zoom}%</span>
        <Button
          aria-label="Reset crop"
          onClick={() => change({ ...photo, ...centered })}
          size="sm"
          type="button"
          variant="ghost"
        >
          <RotateCcw /> Reset crop
        </Button>
      </div>
      <Slider
        aria-label="Crop zoom"
        max={300}
        min={100}
        onValueChange={([zoom]) => change({ ...photo, zoom })}
        step={5}
        value={[photo.zoom]}
      />
      <p className="text-xs text-muted-foreground">
        Zoom in, then drag or use the arrow keys to reposition.
      </p>
    </div>
  );
}

type EditProps = {
  image: ImageItem;
  photo: Photo;
  apply: (image: ImageItem, photo: Photo) => void;
};
function ImageForm({ image, photo, apply }: EditProps) {
  const [draft, setDraft] = useState({ ...image, caption: image.caption ?? "" });
  const [crop, setCrop] = useState(photo);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function replace(file: File) {
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      setError("Choose a JPG, PNG or WebP up to 10 MB.");
      return;
    }
    const url = URL.createObjectURL(file);
    setLoading(true);
    try {
      const probe = new Image();
      probe.src = url;
      await probe.decode();
      setCrop({ ...centered, file });
      setDraft((current) => ({ ...current, alt: "", assetId: allocate() }));
      setError("");
    } catch {
      setError("This image could not be opened. Try another file.");
    } finally {
      URL.revokeObjectURL(url);
      setLoading(false);
    }
  }
  return (
    <DialogContent
      actions={
        <>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button disabled={loading || !!error} onClick={() => apply(draft, crop)}>
            <Check />
            Apply image
          </Button>
        </>
      }
      bodyClassName="min-h-0 overflow-y-auto"
      size="lg"
      title="Edit image"
    >
      <div className={styles.editor}>
        <div className="grid min-w-0 content-start gap-md">
          <Crop change={setCrop} image={draft} photo={crop} />
          <div className={styles.samples}>
            {images.map((sample) => {
              const selected = draft.assetId === sample.assetId;
              return (
                <button
                  aria-label={`Use ${sample.alt}`}
                  aria-pressed={selected}
                  disabled={loading}
                  key={sample.assetId}
                  onClick={() => {
                    setDraft({ ...draft, ...sample });
                    setError("");
                    setCrop(centered);
                  }}
                  style={{ backgroundImage: `url(${artwork[sample.assetId]})` }}
                  title={sample.alt}
                  type="button"
                >
                  {selected && <Check aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid min-w-0 content-start gap-md text-sm">
          <FileUpload
            accept="image/jpeg,image/png,image/webp"
            browseLabel="Choose file"
            disabled={loading}
            emptyLabel="JPG, PNG, WebP"
            error={error}
            filename={crop.file?.name}
            helperText="Up to 10 MB. Files stay in this browser."
            key={draft.assetId}
            label="Replace image"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) return replace(file);
            }}
          />
          <label className="grid gap-xs font-medium">
            Caption
            <Input
              maxLength={pageForgeGalleryLimits.caption}
              onChange={(event) => setDraft({ ...draft, caption: event.target.value })}
              value={draft.caption}
            />
          </label>
          <label className="grid gap-xs font-medium">
            Alt text
            <Input
              maxLength={pageForgeGalleryLimits.alt}
              onChange={(event) => setDraft({ ...draft, alt: event.target.value })}
              placeholder="Describe the image for screen readers"
              rows={3}
              textarea
              value={draft.alt}
            />
          </label>
        </div>
      </div>
    </DialogContent>
  );
}

export function EditableImage({
  image,
  picking,
  standalone = false,
}: {
  image: ImageItem;
  picking?: Picking;
  standalone?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const photo = useContext(PhotoContext)?.[image.id] ?? centered;
  function apply(item: ImageItem, next: Photo) {
    setOpen(false);
    if (
      item.assetId === image.assetId &&
      item.alt === image.alt &&
      item.caption === (image.caption ?? "") &&
      next.zoom === photo.zoom &&
      next.x === photo.x &&
      next.y === photo.y
    )
      return;
    const { id, ...media } = item;
    picking?.edit(
      standalone
        ? { changes: { kind: "media", media }, id, type: "update" }
        : { id, item, type: "replace-item" },
      { id, photo: next },
    );
  }
  return (
    <div className={styles.frame}>
      <Picture image={image} photo={photo} />
      {picking && (
        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger asChild>
            <button
              aria-label={`Edit image ${image.caption || image.alt || "photo"}`}
              className={styles.edit}
              onContextMenu={(event) => {
                event.preventDefault();
                setOpen(true);
              }}
              type="button"
            >
              <span>
                <Pencil aria-hidden="true" />
                Edit
              </span>
            </button>
          </DialogTrigger>
          {open && <ImageForm apply={apply} image={image} photo={photo} />}
        </Dialog>
      )}
    </div>
  );
}
