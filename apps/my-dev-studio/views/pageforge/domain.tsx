import type { PageForgeDomainClaim } from "@shared/lib/repositories/pageforge-domains";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { StudioButton } from "@shared/ui/studio-button";

import { publicSitePath, sitePath } from "@/services/pageforge/builder-paths";

type Action = (form: FormData) => Promise<void>;
const results = {
  detached: "Domain detached. The hosted site URL is canonical.",
  duplicate: "The domain already has an active claim.",
  invalid: "Enter a public hostname without a scheme, port or path.",
  paused: "Domain changes are temporarily paused.",
  pending: "Verify the DNS record and deployment configuration, then check again.",
  premium: "A Premium entitlement is required to claim a custom domain.",
  unavailable: "Verification is temporarily unavailable. Try again later.",
  verified: "Domain ownership and deployment configuration verified.",
};

export function DomainView({
  attach,
  canClaim,
  claim,
  detach,
  handle,
  result,
  siteId,
  verify,
}: {
  attach: Action;
  canClaim: boolean;
  claim: PageForgeDomainClaim | null;
  detach: Action;
  handle: string;
  result?: string;
  siteId: string;
  verify: Action;
}) {
  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <StudioButton href={sitePath(siteId)} variant="link">
          Site settings
        </StudioButton>
        <h1 className="text-3xl font-semibold">Custom domain</h1>
      </div>
      <StudioButton className="w-fit" href={publicSitePath(handle)} variant="outline">
        Hosted site URL
      </StudioButton>
      {result && Object.hasOwn(results, result) && (
        <p role="status">{results[result as keyof typeof results]}</p>
      )}
      {claim ? (
        <section className="grid gap-md rounded-xl border border-border bg-card p-lg">
          <h2 className="break-all text-xl font-semibold">{claim.hostname}</h2>
          <p>
            {claim.active ? "Verified" : "Verification required. The hosted URL remains available."}
          </p>
          {claim.active && claim.verifiedUntil && (
            <p>
              Review DNS again by{" "}
              <time dateTime={claim.verifiedUntil}>
                {new Date(claim.verifiedUntil).toISOString().slice(0, 10)} UTC
              </time>
              .
            </p>
          )}
          <p>Add the domain to the Studio deployment and publish this DNS TXT record.</p>
          <dl className="grid gap-xs break-all">
            <dt className="font-semibold">Record name</dt>
            <dd>
              <code>_pageforge.{claim.hostname}</code>
            </dd>
            <dt className="font-semibold">Record value</dt>
            <dd>
              <code>pageforge={claim.challenge}</code>
            </dd>
          </dl>
          <div className="flex flex-wrap gap-sm">
            <form action={verify}>
              <Button disabled={!canClaim} type="submit">
                Verify domain
              </Button>
            </form>
            <form action={detach}>
              <Button type="submit" variant="outline">
                Detach domain
              </Button>
            </form>
          </div>
        </section>
      ) : (
        <form action={attach} className="grid max-w-md gap-md">
          <Label className="grid gap-xs">
            Hostname
            <Input
              disabled={!canClaim}
              maxLength={253}
              name="hostname"
              placeholder="www.example.com"
              required
            />
          </Label>
          <Button className="w-fit" disabled={!canClaim} type="submit">
            Claim domain
          </Button>
          {!canClaim && <p>Custom domains require Premium.</p>}
        </form>
      )}
    </main>
  );
}
