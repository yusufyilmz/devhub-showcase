import { StudioButton } from "@shared/ui_old/studio-button";

const appNames = ["Tasks", "Fitness", "Calendar", "Boards", "Assistant", "Jobs"];

export function SiteAppsView({ back, siteTitle }: { back: string; siteTitle: string }) {
  return (
    <main
      className="mx-auto grid w-full max-w-5xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div className="grid gap-xs">
        <StudioButton className="w-fit" href={back} variant="link">
          {siteTitle}
        </StudioButton>
        <h1 className="text-3xl font-semibold tracking-tight">App pages</h1>
        <p className="text-muted-foreground">
          These apps aren’t available as pages for this site yet. Publishing a site leaves your
          private app data in its original workspace.
        </p>
      </div>
      <ul className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
        {appNames.map((name) => (
          <li className="grid gap-xs rounded-xl border border-border bg-card p-lg" key={name}>
            <h2 className="text-lg font-semibold">{name}</h2>
            <p className="text-muted-foreground text-sm">Coming soon</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
