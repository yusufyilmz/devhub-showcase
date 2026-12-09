"use client";

import { useId, useState } from "react";

import { StudioButton } from "../../actions/studio-button";
import { isSectionImage } from "../../display/media/section-image";
import { SectionHeading } from "../../typography/section-heading/SectionHeading";

export type ProductDetailImage = { id: string; src: string; alt: string; label: string };

export type ProductDetailOption = { id: string; label: string; disabled?: boolean };

export type ProductDetailSectionProps = {
  title: string;
  description?: string;
  price: string;
  images: readonly ProductDetailImage[];
  galleryLabel: string;
  options?: readonly ProductDetailOption[];
  optionLabel?: string;
  addLabel: string;
  onAdd?: (optionId: string | undefined) => void;
};

export function ProductDetailSection({
  title,
  description,
  price,
  images,
  galleryLabel,
  options = [],
  optionLabel,
  addLabel,
  onAdd,
}: ProductDetailSectionProps) {
  const headingId = useId();
  const [selectedImageId, setSelectedImageId] = useState<string>();
  const [selectedOptionId, setSelectedOptionId] = useState<string>();
  const availableImages = images.filter((image) => isSectionImage(image.src));
  const currentImage =
    availableImages.find((image) => image.id === selectedImageId) ?? availableImages[0];
  const currentOption =
    options.find((option) => option.id === selectedOptionId && !option.disabled) ??
    options.find((option) => !option.disabled);

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto grid min-w-0 max-w-7xl items-start gap-lg px-5 py-xl md:gap-2xl md:data-[has-gallery]:grid-cols-[1.25fr_1fr]"
      data-has-gallery={currentImage ? "" : undefined}
    >
      {currentImage && (
        <section aria-label={galleryLabel} className="grid min-w-0 gap-sm">
          <div className="aspect-square overflow-hidden rounded-xl bg-muted">
            {/* biome-ignore lint/performance/noImgElement: Consumer media loads in the browser without a server proxy. */}
            <img
              alt={currentImage.alt}
              className="size-full object-cover"
              referrerPolicy="no-referrer"
              src={currentImage.src}
            />
          </div>
          {availableImages.length > 1 && (
            <ul className="m-0 flex list-none flex-wrap gap-xs p-0">
              {availableImages.map((image) => (
                <li key={image.id}>
                  <StudioButton
                    aria-label={image.label}
                    aria-pressed={image.id === currentImage.id}
                    className="relative size-14 overflow-hidden rounded-md border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:after:pointer-events-none aria-pressed:after:absolute aria-pressed:after:inset-0 aria-pressed:after:rounded-[inherit] aria-pressed:after:ring-[3px] aria-pressed:after:ring-foreground aria-pressed:after:ring-inset sm:size-20"
                    onClick={() => setSelectedImageId(image.id)}
                    type="button"
                    variant="unstyled"
                  >
                    {/* biome-ignore lint/performance/noImgElement: Same consumer image as the full gallery view. */}
                    <img
                      alt=""
                      className="size-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      src={image.src}
                    />
                  </StudioButton>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      <div className="grid min-w-0 gap-md">
        <SectionHeading id={headingId} level={2} title={title} variant="display" />
        <p className="text-xl font-medium">{price}</p>
        {description && <p className="text-muted-foreground">{description}</p>}
        {options.length > 0 && (
          <fieldset className="grid min-w-0 gap-xs">
            {optionLabel && <legend className="mb-xs text-sm font-medium">{optionLabel}</legend>}
            <div className="flex flex-wrap gap-xs">
              {options.map((option) => (
                <StudioButton
                  aria-pressed={option.id === currentOption?.id}
                  className="min-h-11 px-sm aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/90"
                  disabled={option.disabled}
                  key={option.id}
                  onClick={() => setSelectedOptionId(option.id)}
                  type="button"
                  variant="outline"
                >
                  {option.label}
                </StudioButton>
              ))}
            </div>
          </fieldset>
        )}
        <StudioButton
          className="min-h-11 justify-self-start max-sm:w-full"
          disabled={!onAdd || (options.length > 0 && !currentOption)}
          onClick={() => onAdd?.(currentOption?.id)}
          type="button"
        >
          {addLabel}
        </StudioButton>
      </div>
    </section>
  );
}
