"use client";

import { useState } from "react";

import { heroImageLimits, isAllowedHeroImage, useHeroImageUpload } from "@internal/runtime/studio";
import { getPortfolioCopy, type PortfolioProfile } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";

import { HeroSurface } from "../chrome/hero/hero-surface";
import { EditorField, SelectField } from "../PortfolioFields";
import type { HeroSettingsEditorOptions } from "../sections/hero-section/types";

export function HeroSettingsEditor({ profile, onChange }: HeroSettingsEditorOptions) {
  const [preview, setPreview] = useState(false);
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
    <Card asChild interaction="static" layout="custom">
      <section className="editor-card grid min-w-0 gap-md p-md md:p-lg">
        <h2 className="text-xl font-semibold">Hero background</h2>
        <p>
          Use an image or a muted video behind your introduction. Video respects reduced motion and
          includes a pause control. Use media you have permission to publish.
        </p>
        <Label>
          <Checkbox
            checked={Boolean(hero)}
            onCheckedChange={(checked) => (checked === true ? update({}) : clear())}
          />{" "}
          Use hero background
        </Label>
        {hero && (
          <>
            <SelectField
              label="Background type"
              onChange={(kind) => update({ kind: kind as "image" | "video" })}
              value={hero.kind}
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </SelectField>
            {upload && (
              <>
                <Label>
                  Upload a photo
                  <Input
                    accept={heroImageLimits.accept.join(",")}
                    disabled={uploading}
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0];
                      event.currentTarget.value = "";
                      if (!file) return;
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
                    }}
                    type="file"
                  />
                </Label>
                <p role="status">
                  {uploading
                    ? "Uploading photo…"
                    : "PNG, JPEG or WebP up to 2 MB. Uploaded photos are public once the portfolio is published."}
                </p>
                {uploadError && <p role="alert">{uploadError}</p>}
              </>
            )}
            <EditorField
              hint="A direct HTTP or HTTPS image or video file URL, not a social post URL."
              label="Background media URL"
              onChange={(url) => update({ url })}
              required
              type="url"
              value={hero.url}
            />
            {hero.kind === "video" && (
              <EditorField
                hint="Optional still image shown while the video is paused or unavailable."
                label="Video poster URL"
                onChange={(poster) => update({ poster })}
                type="url"
                value={hero.poster ?? ""}
              />
            )}
            <SelectField
              label="Background position"
              onChange={(position) => update({ position: position as typeof hero.position })}
              value={hero.position}
            >
              <option value="center">Center</option>
              <option value="top">Top</option>
              <option value="bottom">Bottom</option>
            </SelectField>
            <SelectField
              label="Background overlay"
              onChange={(overlay) => update({ overlay: overlay as typeof hero.overlay })}
              value={hero.overlay}
            >
              <option value="strong">Strong contrast</option>
              <option value="soft">Soft contrast</option>
            </SelectField>
            <details onToggle={(event) => setPreview(event.currentTarget.open)}>
              <summary>Preview hero background</summary>
              {preview && (
                <HeroSurface
                  labels={{
                    pause: text.pauseBackground,
                    play: text.playBackground,
                  }}
                  media={hero}
                >
                  <div className="py-16">
                    <h2>{profile.name}</h2>
                    <p>{profile.title}</p>
                    <p>{profile.summary}</p>
                  </div>
                </HeroSurface>
              )}
            </details>
            <Button className="justify-self-start" onClick={clear} type="button" variant="outline">
              Remove hero background
            </Button>
          </>
        )}
      </section>
    </Card>
  );
}
