import type { PageForgeAsset } from "@shared/lib/repositories/pageforge-releases";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { StudioButton } from "@shared/ui/studio-button";

import { draftAssetPath } from "@/services/pageforge/builder-paths";

export function SiteImages({
  siteId,
  assets,
  result,
  setApproval,
}: {
  siteId: string;
  assets: PageForgeAsset[];
  result?: string;
  setApproval: (id: string, approved: boolean, form: FormData) => Promise<void>;
}) {
  return (
    <section className="grid gap-md rounded-xl border border-border bg-card p-lg" id="images">
      <h2 className="text-xl font-semibold">Site images</h2>
      {result === "uploaded" && (
        <p role="status">Image uploaded. Review it before approving public use.</p>
      )}
      {result === "paused" && <p role="alert">Image uploads are temporarily paused.</p>}
      {result === "capacity" && (
        <p role="alert">
          Your image allowance is full. Existing images and drafts remain available.
        </p>
      )}
      {result === "invalid" && (
        <p role="alert">
          Upload failed. Use a PNG, JPEG or WebP under 2 MB and within the site's image allowance.
        </p>
      )}
      <form
        action={`/api/studio/sites/${siteId}/assets`}
        className="grid max-w-lg gap-sm"
        encType="multipart/form-data"
        method="post"
      >
        <Input name="requestId" type="hidden" value={crypto.randomUUID()} />
        <Label className="grid gap-xs">
          Image name
          <Input maxLength={120} name="label" required />
        </Label>
        <Label className="grid gap-xs">
          Image file
          <Input accept="image/png,image/jpeg,image/webp" name="image" required type="file" />
        </Label>
        <div>
          <Button type="submit">Upload image</Button>
        </div>
      </form>
      <ul className="grid gap-xs">
        {assets.map((asset) => (
          <li className="flex flex-wrap items-center gap-sm" key={asset.id}>
            <span>
              {asset.label} · {asset.status}
            </span>
            {asset.status !== "revoked" && (
              <StudioButton
                href={draftAssetPath(siteId, asset.id)}
                rel="noopener"
                target="_blank"
                variant="link"
              >
                Inspect image
              </StudioButton>
            )}
            <form action={setApproval.bind(null, asset.id, asset.status !== "approved")}>
              <Button type="submit" variant="outline">
                {asset.status === "approved" ? "Revoke approval" : "Approve image"}
              </Button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}
