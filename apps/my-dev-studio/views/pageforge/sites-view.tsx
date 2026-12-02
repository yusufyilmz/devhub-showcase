import type { PageForgeSettings } from "@shared/lib/schemas/pageforge";
import { pageForgeStarter } from "@shared/lib/services/pageforge-templates";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui/native-select";
import { Textarea } from "@shared/ui/textarea";

import {
  pagePath,
  previewPath,
  releasePath,
  sitePath,
  sitesPath,
} from "@/services/pageforge/builder-paths";

import { NavigationEditor } from "./navigation-editor";

type Site = { id: string; handle: string; settings: PageForgeSettings };
type Page = { id: string; title: string; slug: string };
type Manage = (
  operation: "create" | "rename" | "duplicate" | "archive",
  id: string | undefined,
  form: FormData,
) => Promise<void>;

const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";
const frame = "mx-auto grid w-full max-w-5xl gap-xl px-md py-xl";
const field = "grid gap-xs";

function FormError({ error }: { error?: string }) {
  const messages: Record<string, string> = {
    archive:
      "Select a valid replacement for Home and remove any links from other pages to the page you want to archive.",
    duplicate: "That handle or page slug is already taken.",
    invalid: "Check the required fields, slug, language code, and page selections.",
  };
  return error && Object.hasOwn(messages, error) ? <p role="alert">{messages[error]}</p> : null;
}

export function SitesView({
  sites,
  error,
  createSite,
}: {
  sites: Site[];
  error?: string;
  createSite: (form: FormData) => Promise<void>;
}) {
  return (
    <main className={frame} id="admin-content" tabIndex={-1}>
      <h1 className="text-3xl font-semibold tracking-tight">Sites</h1>
      <div>
        <Button href={`${sitesPath}/templates`} variant="outline">
          Browse site templates
        </Button>
      </div>
      <FormError error={error} />
      <section className={panel}>
        <h2 className="text-xl font-semibold">Create a blank site</h2>
        <form action={createSite} className="grid max-w-md gap-md">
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
      {sites.length > 0 && (
        <ul aria-label="Your sites" className="grid gap-sm">
          {sites.map(({ id, handle, settings }) => (
            <li className={panel} key={id}>
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <div>
                  <h2 className="text-xl font-semibold">{settings.title}</h2>
                  <p className="text-muted-foreground">{handle}</p>
                </div>
                <Button href={sitePath(id)} variant="outline">
                  Manage {settings.title}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function PageFields({ title, slug }: { title?: string; slug?: string }) {
  return (
    <div className="grid gap-sm sm:grid-cols-2">
      <Label className={field}>
        Page name
        <Input defaultValue={title} maxLength={120} name="title" required />
      </Label>
      <Label className={field}>
        Page slug
        <Input
          autoCapitalize="none"
          defaultValue={slug}
          maxLength={64}
          name="slug"
          pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
          required
        />
      </Label>
    </div>
  );
}

export function SiteSettingsView({
  site,
  pages,
  error,
  save,
  manage,
  addTemplate,
  images,
}: {
  site: Site;
  pages: Page[];
  error?: string;
  save: (form: FormData) => Promise<void>;
  manage: Manage;
  addTemplate: (form: FormData) => Promise<void>;
  images?: React.ReactNode;
}) {
  const { settings, handle } = site;
  return (
    <main className={frame} id="admin-content" tabIndex={-1}>
      <div>
        <Button href={sitesPath} variant="link">
          All sites
        </Button>
        <h1 className="text-3xl font-semibold tracking-tight">{settings.title}</h1>
        <p className="text-muted-foreground">{handle}</p>
        <Button href={releasePath(site.id)} variant="outline">
          Review publication
        </Button>
      </div>
      <FormError error={error} />
      <section className={panel}>
        <h2 className="text-xl font-semibold">Site settings</h2>
        <form action={save} className="grid gap-md">
          <Label className={field}>
            Site name
            <Input defaultValue={settings.title} maxLength={120} name="title" required />
          </Label>
          <div className="grid gap-md sm:grid-cols-2">
            <Label className={field}>
              Theme
              <NativeSelect defaultValue={settings.theme} name="theme">
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </NativeSelect>
            </Label>
            <Label className={field}>
              Language code
              <Input
                defaultValue={settings.language ?? "en"}
                maxLength={35}
                name="language"
                placeholder="en, tr, or es"
                required
              />
            </Label>
          </div>
          <Label className={field}>
            Homepage
            <NativeSelect
              defaultValue={settings.homePageId ?? ""}
              name="homePageId"
              required={pages.length > 0}
            >
              <option disabled={pages.length > 0} value="">
                No homepage
              </option>
              {pages.map((page) => (
                <option key={page.id} value={page.id}>
                  {page.title}
                </option>
              ))}
            </NativeSelect>
          </Label>
          <NavigationEditor
            key={settings.navigation.join(",")}
            pages={pages}
            selected={settings.navigation}
          />
          <Label className={field}>
            Footer
            <Textarea defaultValue={settings.footer} maxLength={300} name="footer" />
          </Label>
          <div>
            <Button type="submit">Save site settings</Button>
          </div>
        </form>
      </section>
      <section className={panel}>
        <h2 className="text-xl font-semibold">Pages</h2>
        <form action={manage.bind(null, "create", undefined)} className="grid gap-sm">
          <PageFields />
          <div>
            <Button type="submit">Create page</Button>
          </div>
        </form>
        <details>
          <summary className="cursor-pointer">Add a page from a template</summary>
          <form action={addTemplate} className="grid gap-sm pt-sm">
            <Label className={field}>
              Page template
              <NativeSelect name="page">
                {pageForgeStarter.pages.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.document.title}
                  </option>
                ))}
              </NativeSelect>
            </Label>
            <Label className={field}>
              New page slug
              <Input maxLength={64} name="slug" required />
            </Label>
            <div>
              <Button type="submit" variant="outline">
                Apply page template
              </Button>
            </div>
          </form>
        </details>
        <ul className="grid gap-md">
          {pages.map((page) => (
            <PageManagement key={page.id} manage={manage} page={page} pages={pages} site={site} />
          ))}
        </ul>
      </section>
      {images}
    </main>
  );
}

function PageManagement({
  site,
  page,
  pages,
  manage,
}: {
  site: Site;
  page: Page;
  pages: Page[];
  manage: Manage;
}) {
  const home = site.settings.homePageId === page.id;
  const otherPages = pages.filter(({ id }) => id !== page.id);
  return (
    <li className="grid gap-sm rounded-lg border border-border p-md">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div>
          <h3 className="font-semibold">
            {page.title}
            {home ? " (Home)" : ""}
          </h3>
          <p className="text-sm text-muted-foreground">{page.slug}</p>
        </div>
        <div className="flex flex-wrap gap-xs">
          <Button href={pagePath(site.id, page.id)} variant="outline">
            Edit {page.title}
          </Button>
          <Button href={previewPath(site.id, page.id)} variant="ghost">
            Preview {page.title}
          </Button>
        </div>
      </div>
      <details>
        <summary className="cursor-pointer">Rename</summary>
        <form action={manage.bind(null, "rename", page.id)} className="grid gap-sm pt-sm">
          <PageFields slug={page.slug} title={page.title} />
          <div>
            <Button type="submit">Save name and slug</Button>
          </div>
        </form>
      </details>
      <details>
        <summary className="cursor-pointer">Duplicate</summary>
        <form action={manage.bind(null, "duplicate", page.id)} className="grid gap-sm pt-sm">
          <PageFields title={`${page.title} copy`.slice(0, 120)} />
          <div>
            <Button type="submit">Duplicate page</Button>
          </div>
        </form>
      </details>
      <details>
        <summary className="cursor-pointer">Archive</summary>
        <form action={manage.bind(null, "archive", page.id)} className="grid gap-sm pt-sm">
          <p>
            Archiving removes this page from navigation and preserves its draft history. Withdraw
            the live site first if this page is published. Remove links to it from other pages
            first.
          </p>
          {home && (
            <Label className={field}>
              Replacement homepage
              <NativeSelect defaultValue="" name="replacementHome" required>
                <option disabled value="">
                  Choose a page
                </option>
                {otherPages.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </NativeSelect>
            </Label>
          )}
          {home && !otherPages.length && <p>Create another page before archiving Home.</p>}
          <div>
            <Button disabled={home && !otherPages.length} type="submit" variant="destructive">
              Archive page
            </Button>
          </div>
        </form>
      </details>
    </li>
  );
}
