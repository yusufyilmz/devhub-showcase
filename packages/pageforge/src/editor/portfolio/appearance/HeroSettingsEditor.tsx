"use client";

import { useState } from "react";

import { heroImageLimits, isAllowedHeroImage, useHeroImageUpload } from "@internal/runtime/studio";
import { getPortfolioCopy, type PortfolioProfile } from "@internal/types";
import { HeroSettingsEditor as HeroControls } from "@mydevstudio/ui/portfolio/appearance";

import type { PortfolioEditorProps } from "../types";

export function HeroSettingsEditor({ profile, onChange }: PortfolioEditorProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const upload = useHeroImageUpload();
  const text = getPortfolioCopy(profile.portfolioLanguage);
  const hero = profile.hero;
  const update = (patch: Partial<NonNullable<PortfolioProfile["hero"]>>) =>
    onChange({
      ...profile,
      hero: {
        ...(hero ?? {
          kind: "image",
          overlay: "strong",
          position: "center",
          url: "",
        }),
        ...patch,
      },
    });
  const clear = () => {
    const { hero: _hero, ...rest } = profile;
    onChange(rest);
  };
  return (
    <HeroControls
      hero={hero}
      labels={{ pause: text.pauseBackground, play: text.playBackground }}
      onChange={update}
      onClear={clear}
      upload={
        upload
          ? {
              accept: heroImageLimits.accept.join(","),
              busy: uploading,
              error: uploadError,
              onSelect: (file) => {
                if (!isAllowedHeroImage(file)) {
                  setUploadError("Use a PNG, JPEG or WebP under 2 MB.");
                  return;
                }
                setUploading(true);
                setUploadError(null);
                upload(file)
                  .then((url) => update({ kind: "image", url }))
                  .catch((error: unknown) =>
                    setUploadError(
                      error instanceof Error ? error.message : "Upload failed. Try again.",
                    ),
                  )
                  .finally(() => setUploading(false));
              },
            }
          : undefined
      }
    >
      <h2>{profile.name}</h2>
      <p>{profile.title}</p>
      <p>{profile.summary}</p>
    </HeroControls>
  );
}
