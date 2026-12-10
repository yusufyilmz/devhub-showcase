"use client";

import { type ComponentProps, useState } from "react";

import { cn } from "cn";
import { ArrowUpRight, MapPin } from "lucide-react";

import { getPortfolioCopy, type PortfolioLanguage } from "@shared/types";

import { buttonVariants } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";

export type LocationMapProps = Omit<ComponentProps<"div">, "title"> & {
  latitude: number;
  longitude: number;
  /** Place name shown before the map loads and used as the iframe title. */
  title: string;
  language?: PortfolioLanguage;
  loadLabel?: string;
  viewLabel?: string;
};

type MapStatus = "idle" | "loading" | "ready";

/**
 * An OpenStreetMap embed that loads only after the visitor asks, so no third-party
 * request is made on page view. Invalid coordinates render nothing.
 */
export function LocationMap({
  latitude,
  longitude,
  title,
  language,
  loadLabel,
  viewLabel,
  className,
  ...props
}: LocationMapProps) {
  if (
    !Number.isFinite(latitude) ||
    Math.abs(latitude) > 90 ||
    !Number.isFinite(longitude) ||
    Math.abs(longitude) > 180
  ) {
    return null;
  }

  return (
    <MapPreview
      className={className}
      key={`${latitude}:${longitude}`}
      language={language}
      latitude={latitude}
      loadLabel={loadLabel}
      longitude={longitude}
      title={title}
      viewLabel={viewLabel}
      {...props}
    />
  );
}

function MapPreview({
  latitude,
  longitude,
  title,
  language,
  loadLabel,
  viewLabel,
  className,
  ...props
}: LocationMapProps) {
  const text = getPortfolioCopy(language);
  const [status, setStatus] = useState<MapStatus>("idle");
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${Math.max(-180, longitude - 0.01)},${Math.max(-90, latitude - 0.01)},${Math.min(180, longitude + 0.01)},${Math.min(90, latitude + 0.01)}&layer=mapnik&marker=${latitude},${longitude}`;
  const viewUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

  return (
    <div
      className={cn("grid min-w-0 justify-items-start gap-(--spacing-sm)", className)}
      data-slot="location-map"
      data-state={status}
      {...props}
    >
      <div
        aria-busy={status === "loading"}
        className="relative h-[clamp(11rem,42vw,25rem)] w-full overflow-hidden rounded-xl border border-border bg-muted shadow-sm"
      >
        {status !== "idle" && (
          <iframe
            className={cn(
              "absolute inset-0 size-full border-0 transition-opacity duration-150",
              status === "ready" ? "opacity-100 motion-fade" : "opacity-0",
            )}
            loading="lazy"
            onLoad={() => setStatus("ready")}
            referrerPolicy="no-referrer"
            src={embedUrl}
            title={title}
          />
        )}
        {status !== "ready" && (
          <div className="absolute inset-0 grid content-center justify-items-center gap-(--spacing-sm) px-(--spacing-md) text-center">
            <MapPin aria-hidden="true" className="size-7 text-primary" />
            <p className="font-medium text-foreground">{title}</p>
            <StudioButton
              className="h-auto min-h-10 min-w-0 max-w-full whitespace-normal"
              disabled={status === "loading"}
              loading={status === "loading"}
              loadingLabel={text.loadMap}
              onClick={() => setStatus("loading")}
              startIcon={<MapPin />}
              variant="primary"
            >
              {loadLabel ?? text.loadMap}
            </StudioButton>
          </div>
        )}
      </div>
      <a
        className={cn(
          buttonVariants({ variant: "link" }),
          "h-auto min-h-10 min-w-0 max-w-full justify-start whitespace-normal",
        )}
        href={viewUrl}
      >
        {viewLabel ?? text.viewMap}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}
