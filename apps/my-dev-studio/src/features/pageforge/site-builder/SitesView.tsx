import type { ComponentProps } from "react";

import { FormError, SiteEditor } from "@internal/pageforge/site-builder";
import { StartSite } from "@internal/pageforge/templates/ui";
import type { PageForgeSettings, PageForgeUsage } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { ArrowRight } from "@mydevstudio/ui/icons";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";

import {
  collectionsPath,
  newPagePath,
  pagePath,
  previewPath,
  releasePath,
  siteAppsPath,
  sitePath,
  sitesPath,
} from "@/features/pageforge/routes";

type Site = { id: string; handle: string | null; settings: PageForgeSettings };
const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

const field = "grid gap-xs";

export function SitesView({
  sites,
  usage,
  error,
  createSite,
}: {
  sites: Site[];
  usage: PageForgeUsage | null;
  error?: string;
  createSite: (form: FormData) => Promise<void>;
}) {
  return (
    <StartSite hasSites={sites.length > 0} sitesPath={sitesPath}>
      <FormError error={error} />
      <section data-blank="">
        <h2 className="text-xl font-semibold">Create a blank site</h2>
        <form action={createSite}>
          <Input name="requestId" type="hidden" value={crypto.randomUUID()} />
          <Label className={field}>
            Site name
            <Input maxLength={120} name="title" required />
          </Label>
          <Label className={field}>
            Site handle
            <Input
              autoCapitalize="none"
              maxLength={50}
              minLength={3}
              name="handle"
              pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
              required
            />
          </Label>
          <div>
            <Button type="submit">Create site</Button>
          </div>
        </form>
      </section>
      <section id="my-sites">
        <div data-heading="">
          <h2>Your sites</h2>{" "}
          {usage && (
            <p>
              {usage.sites.used} of {usage.sites.limit} site slots used ·{" "}
              {usage.plan === "pro" ? "Premium" : "Free"} plan
            </p>
          )}
        </div>
        {sites.length > 0 ? (
          <ul aria-label="Your sites" className="grid gap-sm">
            {sites.map(({ id, handle, settings }) => (
              <li className={panel} key={id}>
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <div>
                    <h3>
                      <a href={sitePath(id)}>{settings.title}</a>
                    </h3>
                    <p className="text-muted-foreground">{handle ?? "Private draft"}</p>
                  </div>
                  <Button
                    aria-label={`Open site · ${settings.title}`}
                    href={sitePath(id)}
                    variant="outline"
                  >
                    Open site <ArrowRight />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>Your sites will appear here after you create one.</p>
        )}
      </section>
    </StartSite>
  );
}

export function SiteBuilder(props: Omit<ComponentProps<typeof SiteEditor>, "links">) {
  const id = props.site.id;
  return (
    <SiteEditor
      {...props}
      links={{
        apps: siteAppsPath(id),
        collections: collectionsPath(id),
        create: newPagePath(id),
        domains: `${sitePath(id)}/domains`,
        export: `/api${sitePath(id)}/export`,
        languages: `${sitePath(id)}/languages`,
        page: (pageId) => pagePath(id, pageId),
        preview: (pageId) => previewPath(id, pageId),
        release: releasePath(id),
        sites: sitesPath,
      }}
    />
  );
}
