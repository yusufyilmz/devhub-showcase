"use client";

import { type FormEvent, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeAsset } from "@internal/types";
import { Alert } from "@mydevstudio/ui/alert";
import { Button } from "@mydevstudio/ui/button";
import { Eye, ImageIcon, Upload, Video } from "@mydevstudio/ui/icons";
import { Input } from "@mydevstudio/ui/input";
import { RadioButton, RadioGroup } from "@mydevstudio/ui/radio-group";
import { TextField } from "@mydevstudio/ui/text-field";

import { sitePanel } from "./styles";

type Props = {
  assetsUrl: string;
  assets: PageForgeAsset[];
  result?: string;
  setApproval: (id: string, approved: boolean, form: FormData) => Promise<void>;
};

function uploadFailure(code?: string) {
  switch (code) {
    case "paused":
    case "capacity":
    case "invalid":
    case "network":
    case "unavailable":
      return code;
    default:
      return undefined;
  }
}

async function convert(url: string, form: HTMLFormElement) {
  const file = form.querySelector<HTMLInputElement>('input[name="motion"]')?.files?.[0];
  if (!file?.size || file.size > 2 * 1024 * 1024) return "invalid";
  try {
    const response = await fetch(url, {
      body: new FormData(form),
      headers: { Accept: "application/json" },
      method: "POST",
    });
    const data = await response.json();
    if (response.ok && data?.result === "uploaded") return "uploaded";
    return uploadFailure(data?.result) ?? "network";
  } catch {
    return "network";
  }
}

function UploadForm({ assetsUrl, result }: Pick<Props, "assetsUrl" | "result">) {
  const t = useMessages().studio.siteMedia;
  const [motion, setMotion] = useState(result === "unavailable");
  const [notice, setNotice] = useState<string | undefined>(
    result === "uploaded" ? result : uploadFailure(result),
  );
  const [requestId, setRequestId] = useState("");
  const busy = notice === "processing";
  const error = uploadFailure(notice);

  async function submit(event: FormEvent<HTMLFormElement>) {
    if (!motion || event.defaultPrevented) return;
    event.preventDefault();
    if (busy) return;
    setNotice("processing");
    const status = await convert(assetsUrl, event.currentTarget);
    if (status !== "uploaded") {
      setNotice(status);
      return;
    }
    // Reload the authoritative list, even after a second upload at the same URL.
    window.history.replaceState(window.history.state, "", "?media=uploaded#images");
    window.location.reload();
  }
  function changed() {
    // Retries of unchanged input must reuse the same allocation.
    setRequestId(crypto.randomUUID());
    setNotice(undefined);
  }
  return (
    <form
      action={assetsUrl}
      className="grid min-w-0 max-w-lg gap-sm"
      encType="multipart/form-data"
      method="post"
      onSubmit={submit}
    >
      {notice === "uploaded" && <Alert title={t.uploaded} />}
      {busy && <Alert title={t.processing} />}
      {error && <Alert description={t[error]} title={t.failed} variant="destructive" />}
      <Input name="requestId" type="hidden" value={requestId} />
      <RadioGroup
        aria-label={t.kind}
        className="flex flex-wrap"
        disabled={busy}
        onValueChange={(value) => {
          setMotion(value === "motion");
          changed();
        }}
        value={motion ? "motion" : "image"}
      >
        <RadioButton label={t.image} value="image" />
        <RadioButton label={t.motion} value="motion" />
      </RadioGroup>
      <TextField
        disabled={busy}
        label={motion ? t.motionName : t.imageName}
        maxLength={120}
        name="label"
        onChange={changed}
        required
      />
      <TextField
        accept={motion ? "video/mp4,image/gif" : "image/png,image/jpeg,image/webp"}
        disabled={busy}
        helperText={motion ? t.motionHelp : t.imageHelp}
        key={motion ? "motion" : "image"}
        label={motion ? t.motionFile : t.imageFile}
        name={motion ? "motion" : "image"}
        onChange={changed}
        required
        type="file"
      />
      <div>
        <Button disabled={busy} type="submit">
          <Upload />
          {error ? t.retry : motion ? t.uploadMotion : t.uploadImage}
        </Button>
      </div>
    </form>
  );
}

export function SiteImages({ assetsUrl, assets, result, setApproval }: Props) {
  const t = useMessages().studio.siteMedia;
  return (
    <section className={sitePanel} id="images">
      <h2 className="text-xl font-semibold">{t.title}</h2>
      <UploadForm assetsUrl={assetsUrl} result={result} />
      <ul className="grid min-w-0 gap-xs">
        {assets.map((asset) => {
          const url = `${assetsUrl}/${asset.id}`;
          const approved = asset.status === "approved";
          return (
            <li data-image-row="" key={asset.id}>
              {asset.motion ? <Video size={16} /> : <ImageIcon size={16} />}
              <span>
                {asset.label} · {t[asset.status]}
              </span>
              {asset.status !== "revoked" && (
                <>
                  {asset.motion && (
                    <>
                      <video
                        aria-label={asset.label}
                        className="aspect-video w-full rounded-md bg-muted object-contain"
                        controls
                        muted
                        playsInline
                        poster={url}
                        preload="none"
                        src={`${url}?motion=1`}
                      />
                      <p className="text-sm text-muted-foreground">{t.review}</p>
                    </>
                  )}
                  <Button href={url} rel="noopener" target="_blank" variant="link">
                    <Eye />
                    {asset.motion ? t.poster : t.inspect}
                  </Button>
                </>
              )}
              <form action={setApproval.bind(null, asset.id, !approved)}>
                <Button type="submit" variant="outline">
                  {approved ? t.revoke : asset.motion ? t.approveMotion : t.approve}
                </Button>
              </form>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
