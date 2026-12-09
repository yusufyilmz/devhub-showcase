import Image from "next/image";

import type { CatalogItem } from "@shared/mezatonline-lib/repositories/catalog-items";
import { Input } from "@shared/ui/input";
import { ArrowDown, ArrowUp, Star, Trash2 } from "lucide-react";

import { getMessages, type Locale, type Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { ImageUploadForm } from "./image-upload-form";

type GalleryImage = { path?: string | null; signedUrl?: string | null };
export type ListingGalleryData = { data?: GalleryImage[] | null; error?: unknown } | null;

export function ListingGallery({
  editable,
  gallery,
  imageError,
  item,
  labels,
  locale,
  lot,
  moveItemImage,
  removeItemImage,
}: {
  editable: boolean;
  gallery: ListingGalleryData;
  imageError: boolean;
  item: Pick<CatalogItem, "id" | "title">;
  labels: Messages["sellerItems"];
  locale: Locale;
  lot: string;
  moveItemImage?: (direction: "cover" | "earlier" | "later", formData: FormData) => Promise<void>;
  removeItemImage: (formData: FormData) => Promise<void>;
}) {
  const inventory = getMessages(locale).inventory;
  const failed = imageError || Boolean(gallery?.error);
  const photos =
    gallery?.data?.flatMap(({ path, signedUrl }) =>
      path && signedUrl ? [{ path, signedUrl }] : [],
    ) ?? [];
  return (
    <div className="grid gap-4">
      <p className="text-muted-foreground text-sm">{labels.previewPrivate}</p>
      {editable && <ImageUploadForm itemId={item.id} labels={labels} locale={locale} />}
      {failed && (
        <Banner live="assertive" role="alert" variant="destructive">
          {labels.photoLoadFailed}
        </Banner>
      )}
      {photos.length === 0 && !failed ? (
        <p className="text-muted-foreground text-sm">{labels.noPhotos}</p>
      ) : null}
      {photos.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {photos.map(({ path, signedUrl }, index) => (
            <div className="group grid gap-2 rounded-xl border bg-background p-2" key={path}>
              <div className="overflow-hidden rounded-lg bg-secondary">
                <Image
                  alt={`${item.title} (${index + 1})`}
                  className="aspect-square w-full object-cover transition-transform duration-theme ease-theme motion-reduce:transition-none motion-safe:group-hover:scale-[1.03]"
                  height={320}
                  src={signedUrl}
                  unoptimized
                  width={320}
                />
              </div>
              {index === 0 ? (
                <p className="inline-flex items-center gap-1 text-sm font-medium">
                  <DecorativeIcon icon={Star} />
                  {labels.cover}
                </p>
              ) : null}
              {editable && (
                <form action={removeItemImage} className="flex flex-wrap gap-2">
                  <Input name="locale" type="hidden" unstyled value={locale} />
                  <Input name="lot" type="hidden" unstyled value={lot} />
                  <Input name="itemId" type="hidden" unstyled value={item.id} />
                  <Input name="imageName" type="hidden" unstyled value={path.split("/").at(-1)} />
                  <Button
                    aria-label={`${labels.removePhoto} ${index + 1}`}
                    className="min-h-11"
                    size="sm"
                    type="submit"
                    variant="outline"
                  >
                    <DecorativeIcon icon={Trash2} />
                    {labels.removePhoto}
                  </Button>
                  {moveItemImage && index > 0 && (
                    <Button
                      aria-label={`${labels.setCover} ${index + 1}`}
                      className="min-h-11"
                      formAction={moveItemImage.bind(null, "cover")}
                      size="sm"
                      type="submit"
                      variant="outline"
                    >
                      <DecorativeIcon icon={Star} />
                      {labels.setCover}
                    </Button>
                  )}
                  {moveItemImage && index > 0 && (
                    <Button
                      aria-label={`${inventory.earlier} ${index + 1}`}
                      className="min-h-11"
                      formAction={moveItemImage.bind(null, "earlier")}
                      size="sm"
                      type="submit"
                      variant="ghost"
                    >
                      <DecorativeIcon icon={ArrowUp} />
                      {inventory.earlier}
                    </Button>
                  )}
                  {moveItemImage && index < photos.length - 1 && (
                    <Button
                      aria-label={`${inventory.later} ${index + 1}`}
                      className="min-h-11"
                      formAction={moveItemImage.bind(null, "later")}
                      size="sm"
                      type="submit"
                      variant="ghost"
                    >
                      <DecorativeIcon icon={ArrowDown} />
                      {inventory.later}
                    </Button>
                  )}
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
