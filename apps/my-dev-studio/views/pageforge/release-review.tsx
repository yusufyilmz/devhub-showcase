import type { PageForgeReview } from "@shared/types";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";

import {
  collectionsPath,
  previewPath,
  publicSitePath,
  sitePath,
} from "@/services/pageforge/builder-paths";

const message = {
  blocked: "The release change was rejected. Check the homepage, images, and page availability.",
  paused: "Publishing is temporarily paused. The current release stays available.",
  publish: "The reviewed draft is live.",
  reserved:
    "A page slug is reserved by an earlier release. Choose a different slug and review again.",
  restore: "The selected release is live again.",
  stale: "The site changed after review. Review these current revisions before continuing.",
  withdraw: "The public site is withdrawn.",
};

type Change = (
  kind: "publish" | "withdraw" | "restore",
  restoreId: string | undefined,
  form: FormData,
) => Promise<void>;

function ReleaseForm({
  action,
  token,
  children,
}: {
  action: (form: FormData) => Promise<void>;
  token: string;
  children: React.ReactNode;
}) {
  return (
    <form action={action}>
      <Input name="token" type="hidden" value={token} />
      <Input name="request" type="hidden" value={crypto.randomUUID()} />
      {children}
    </form>
  );
}

export function ReleaseReviewView({
  review,
  siteId,
  result,
  change,
}: {
  review: PageForgeReview;
  siteId: string;
  result?: string;
  change: Change;
}) {
  const home = review.pages.find(({ id }) => id === review.settings.homePageId);
  const canPublish = review.handle && home?.visible && review.unapprovedImages === 0;
  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <Button href={sitePath(siteId)} presentation="expressive" variant="link">
          Site settings
        </Button>
        <h1 className="text-3xl font-semibold">Review {review.settings.title}</h1>
        <p>{review.active ? "This site has a live release." : "This site is private."}</p>
      </div>
      {result && Object.hasOwn(message, result) && (
        <p role="status">{message[result as keyof typeof message]}</p>
      )}
      <section className="grid gap-sm rounded-xl border border-border bg-card p-lg">
        <h2 className="text-xl font-semibold">Draft pages</h2>
        {!review.handle && (
          <Button
            href={`${sitePath(siteId)}#public-handle`}
            presentation="expressive"
            variant="link"
          >
            Choose a public address before publishing
          </Button>
        )}
        {!home?.visible && <p>Add a visible section to the homepage before publishing.</p>}
        {review.unapprovedImages > 0 && (
          <p>Approve or remove {review.unapprovedImages} image placements before publishing.</p>
        )}
        {review.samples.length > 0 && (
          <p>
            Unedited starter content remains on {Array.from(new Set(review.samples)).join(", ")}.
            Review that content before publishing.
          </p>
        )}
        <p>
          Theme: {review.settings.theme}. Language: {review.settings.language ?? "en"}.
        </p>
        <ul className="grid gap-xs">
          {review.pages.map((page) => (
            <li className="flex flex-wrap items-center gap-xs" key={page.id}>
              <Button href={previewPath(siteId, page.id)} presentation="expressive" variant="link">
                {page.title}
              </Button>
              <span>
                Revision {page.revision} · {page.id === home?.id ? "Homepage" : `/${page.slug}`}
              </span>
            </li>
          ))}
        </ul>
        {review.collections.length > 0 && (
          <div>
            <h3 className="font-semibold">Collections in this release</h3>
            <ul>
              {review.collections.map(({ slug, title, published }) => (
                <li key={slug}>
                  <Button
                    href={collectionsPath(siteId, slug)}
                    presentation="expressive"
                    variant="link"
                  >
                    {title}
                  </Button>
                  <span>{published} entries staged</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex flex-wrap gap-sm">
          <ReleaseForm action={change.bind(null, "publish", undefined)} token={review.token}>
            <Button disabled={!canPublish} type="submit">
              Publish reviewed draft
            </Button>
          </ReleaseForm>
          {review.active && review.handle && (
            <>
              <Button
                href={publicSitePath(review.handle)}
                presentation="expressive"
                variant="outline"
              >
                Visit live site
              </Button>
              <ReleaseForm action={change.bind(null, "withdraw", undefined)} token={review.token}>
                <Button type="submit" variant="destructive">
                  Withdraw live site
                </Button>
              </ReleaseForm>
            </>
          )}
        </div>
      </section>
      {review.history.length > 0 && (
        <section className="grid gap-sm rounded-xl border border-border bg-card p-lg">
          <h2 className="text-xl font-semibold">Release history</h2>
          <ul className="grid gap-sm">
            {review.history.map((item) => (
              <li className="flex flex-wrap items-center gap-sm" key={item.id}>
                <span>
                  Release {item.number} · {item.createdAt.slice(0, 10)}
                </span>
                {item.id === review.active ? (
                  <span>Live</span>
                ) : (
                  <ReleaseForm action={change.bind(null, "restore", item.id)} token={review.token}>
                    <Button type="submit" variant="outline">
                      Restore release {item.number}
                    </Button>
                  </ReleaseForm>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
