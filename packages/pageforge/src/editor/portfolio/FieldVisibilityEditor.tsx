"use client";
import { type ContactField, contactFields, type PortfolioProfile } from "@internal/types";
import { FieldVisibilityEditor as VisibilityControls } from "@mydevstudio/ui/portfolio/controls";

import type { FieldVisibilityOptions } from "./types";

function visible(profile: PortfolioProfile, surface: "website" | "cv", key: ContactField) {
  const fields = surface === "website" ? profile.websiteFields : profile.cvFields;
  if (fields?.[key] === false) return false;
  if (surface === "cv" && key === "email") return profile.cvSettings?.showEmail !== false;
  if (surface === "cv" && key === "phone") return profile.cvSettings?.showPhone !== false;
  return true;
}
export function FieldVisibilityEditor({
  profile,
  onChange,
  surfaces = ["website", "cv"],
}: FieldVisibilityOptions) {
  function update(surface: "website" | "cv", key: ContactField, checked: boolean) {
    const field = surface === "website" ? "websiteFields" : "cvFields";
    const next = { ...profile, [field]: { ...profile[field], [key]: checked } };
    if (surface === "cv" && (key === "email" || key === "phone"))
      next.cvSettings = {
        fontSize: 9,
        includeLanguages: true,
        includeProjects: true,
        pageSize: "A4",
        showEmail: true,
        showPhone: true,
        ...profile.cvSettings,
        [key === "email" ? "showEmail" : "showPhone"]: checked,
      };
    onChange(next);
  }
  return (
    <VisibilityControls
      contactFields={contactFields}
      onFieldChange={update}
      onVisibilityChange={(publicationVisibility) =>
        onChange({ ...profile, publicationVisibility })
      }
      surfaces={surfaces}
      visibility={profile.publicationVisibility ?? "public"}
      visible={(surface, key) => visible(profile, surface, key)}
    />
  );
}
