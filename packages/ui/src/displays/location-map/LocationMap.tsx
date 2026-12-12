"use client";

import { type ComponentProps, useState } from "react";

import { ArrowUpRight, MapPin } from "lucide-react";

import { getPortfolioCopy, type PortfolioLanguage } from "@shared/types";

import { Button, buttonVariants } from "../../actions/button";
import { Spinner } from "../../feedback/spinner";
import { cn } from "../../theme/cn";
import { Typography } from "../../typography/typography";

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

const loadingLabels: Record<PortfolioLanguage, string> = {
  en: "Loading map…",
  es: "Cargando mapa…",
  tr: "Harita yükleniyor…",
};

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

  const loadingLabel = (language && loadingLabels[language]) || loadingLabels.en;

  return (
    <LocationMapSurface
      className={className}
      loadingLabel={loadingLabel}
      loadLabel={loadLabel ?? text.loadMap}
      onLoadMap={() => setStatus("loading")}
      status={status}
      title={title}
      viewLabel={viewLabel ?? text.viewMap}
      viewUrl={viewUrl}
      {...props}
    >
      {status !== "idle" && (
        <iframe
          aria-hidden={status === "loading"}
          className={cn(
            "absolute inset-0 size-full border-0 transition-opacity motion-duration-fast",
            status === "ready" ? "opacity-100 motion-fade" : "opacity-0",
          )}
          loading="lazy"
          onLoad={() => setStatus("ready")}
          referrerPolicy="no-referrer"
          src={embedUrl}
          title={title}
        />
      )}
    </LocationMapSurface>
  );
}

export function LocationMapSurface({
  children,
  className,
  loadLabel,
  loadingLabel,
  onLoadMap,
  status,
  title,
  viewLabel,
  viewUrl,
  ...props
}: Omit<ComponentProps<"div">, "title"> & {
  loadLabel: string;
  loadingLabel: string;
  onLoadMap: () => void;
  status: MapStatus;
  title: string;
  viewLabel: string;
  viewUrl: string;
}) {
  return (
    <div
      className={cn("grid min-w-0 gap-sm", className)}
      data-slot="location-map"
      data-state={status}
      {...props}
    >
      <div className="relative aspect-[44/23] min-h-44 w-full overflow-hidden rounded-xl border border-border bg-muted shadow-sm">
        {children}
        {status !== "ready" && (
          <div className="absolute inset-0 grid content-center justify-items-center gap-sm px-md text-center">
            <MapPin aria-hidden="true" className="size-7 text-primary" />
            <Typography
              as="p"
              className="font-medium wrap-anywhere text-foreground"
              variant="inherit"
            >
              {title}
            </Typography>
            {status === "idle" && (
              <Button
                className="h-auto min-h-10 min-w-0 max-w-full whitespace-normal"
                onClick={onLoadMap}
                presentation="expressive"
                size="sm"
                startIcon={<MapPin />}
                type="button"
                variant="primary"
              >
                {loadLabel}
              </Button>
            )}
            <div
              className={cn(
                "flex items-center gap-xs text-sm text-muted-foreground",
                status !== "loading" && "sr-only",
              )}
              role="status"
            >
              {status === "loading" && (
                <>
                  <span aria-hidden="true">
                    <Spinner />
                  </span>
                  {loadingLabel}
                </>
              )}
            </div>
          </div>
        )}
      </div>
      <a
        className={cn(
          buttonVariants({ variant: "link" }),
          "h-auto min-h-10 min-w-0 max-w-full justify-self-start justify-start whitespace-normal",
        )}
        href={viewUrl}
      >
        {viewLabel}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}
