"use client";

import { useContext, useState } from "react";

import { cn } from "cn";
import { ArrowUpRight, MapPin } from "lucide-react";

import { getPortfolioCopy } from "@shared/types";

import { StudioButton } from "../../actions/studio-button";
import { PassiveSectionPreview } from "../../providers/passive-section-preview";
import { locationMapStyles } from "./styles";
import type { LocationMapProps } from "./types";

export function LocationMap(props: LocationMapProps) {
  const { latitude, longitude } = props;
  if (
    !Number.isFinite(latitude) ||
    Math.abs(latitude) > 90 ||
    !Number.isFinite(longitude) ||
    Math.abs(longitude) > 180
  )
    return null;

  return <MapPreview key={`${latitude}:${longitude}`} {...props} />;
}

function MapPreview({
  latitude,
  loadLabel,
  longitude,
  title,
  language,
  viewLabel,
  viewportClassName,
}: LocationMapProps) {
  const text = getPortfolioCopy(language);
  const passive = useContext(PassiveSectionPreview);
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const url = `https://www.openstreetmap.org/export/embed.html?bbox=${Math.max(-180, longitude - 0.01)},${Math.max(-90, latitude - 0.01)},${Math.min(180, longitude + 0.01)},${Math.min(90, latitude + 0.01)}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <div className={locationMapStyles.container}>
      <div
        aria-busy={status === "loading"}
        className={cn(locationMapStyles.viewport, viewportClassName)}
      >
        {status !== "idle" && (
          <iframe
            className={cn(
              locationMapStyles.frame,
              status === "ready" ? "opacity-100" : "opacity-0",
            )}
            loading="lazy"
            onLoad={() => setStatus("ready")}
            referrerPolicy="no-referrer"
            src={url}
            title={title}
          />
        )}
        {status !== "ready" && (
          <div className={locationMapStyles.placeholder}>
            <MapPin aria-hidden="true" className="size-7 text-primary" />
            <p className="font-medium">{title}</p>
            <StudioButton
              aria-busy={status === "loading"}
              className="h-auto min-h-10 min-w-0 max-w-full whitespace-normal"
              disabled={passive || status === "loading"}
              onClick={() => setStatus("loading")}
              startIcon={<MapPin />}
              type="button"
              variant="default"
            >
              {loadLabel ?? text.loadMap}
            </StudioButton>
          </div>
        )}
      </div>
      <StudioButton
        className="h-auto min-h-10 min-w-0 max-w-full self-start justify-start whitespace-normal"
        endIcon={<ArrowUpRight />}
        href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`}
        variant="link"
      >
        {viewLabel ?? text.viewMap}
      </StudioButton>
    </div>
  );
}

export type { LocationMapProps } from "./types";
