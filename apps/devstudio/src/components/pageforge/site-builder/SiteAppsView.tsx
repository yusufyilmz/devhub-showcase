import { StudioPage } from "@mystudio/ui/studio";

const appNames = ["Tasks", "Fitness", "Calendar", "Boards", "Assistant", "Jobs"];

export function SiteAppsView({ back, siteTitle }: { back: string; siteTitle: string }) {
  return (
    <StudioPage
      back={{ href: back, label: siteTitle }}
      description="These apps aren’t available as pages for this site yet. Publishing a site leaves your private app data in its original workspace."
      title="App pages"
    >
      <ul className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
        {appNames.map((name) => (
          <li className="grid gap-xs rounded-xl border border-border bg-card p-lg" key={name}>
            <h2 className="text-lg font-semibold">{name}</h2>
            <p className="text-muted-foreground text-sm">Coming soon</p>
          </li>
        ))}
      </ul>
    </StudioPage>
  );
}
