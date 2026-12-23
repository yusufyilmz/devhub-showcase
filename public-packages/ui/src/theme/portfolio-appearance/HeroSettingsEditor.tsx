"use client";
import { useState } from "react";

import { Button } from "../../actions/button";
import { HeroSurface } from "../../blocks/hero-surface";
import { Card } from "../../cards/card";
import { EditorField } from "../../editors/portfolio-controls/PortfolioFields";
import { Checkbox } from "../../forms/checkbox";
import { Input } from "../../forms/input";
import { Label } from "../../forms/label";
import { SelectField, SelectItem } from "../../forms/select";
import type { HeroSettingsEditorProps } from "./types";
export function HeroSettingsEditor({
  hero,
  labels,
  upload,
  onChange: update,
  onClear: clear,
  children,
}: HeroSettingsEditorProps) {
  const [preview, setPreview] = useState(false);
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
              onValueChange={(kind) => update({ kind: kind as "image" | "video" })}
              value={hero.kind}
            >
              <SelectItem value="image">Image</SelectItem>
              <SelectItem value="video">Video</SelectItem>
            </SelectField>
            {upload && (
              <>
                <Label>
                  Upload a photo
                  <Input
                    accept={upload.accept}
                    disabled={upload.busy}
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0];
                      event.currentTarget.value = "";
                      if (!file) return;
                      upload.onSelect(file);
                    }}
                    type="file"
                  />
                </Label>
                <p role="status">
                  {upload.busy
                    ? "Uploading photo…"
                    : "PNG, JPEG or WebP up to 2 MB. Uploaded photos are public once the portfolio is published."}
                </p>
                {upload.error && <p role="alert">{upload.error}</p>}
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
              onValueChange={(position) => update({ position: position as typeof hero.position })}
              value={hero.position}
            >
              <SelectItem value="center">Center</SelectItem>
              <SelectItem value="top">Top</SelectItem>
              <SelectItem value="bottom">Bottom</SelectItem>
            </SelectField>
            <SelectField
              label="Background overlay"
              onValueChange={(overlay) => update({ overlay: overlay as typeof hero.overlay })}
              value={hero.overlay}
            >
              <SelectItem value="strong">Strong contrast</SelectItem>
              <SelectItem value="soft">Soft contrast</SelectItem>
            </SelectField>
            <details onToggle={(event) => setPreview(event.currentTarget.open)}>
              <summary>Preview hero background</summary>
              {preview && (
                <HeroSurface labels={labels} media={hero}>
                  <div className="py-16">{children}</div>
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
