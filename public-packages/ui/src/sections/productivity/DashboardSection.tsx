import { MetricCard } from "../../cards/metric-card";
import { safeLink } from "../../utils/safe-link";
import { CollectionFrame } from "../core/CollectionFrame";
import type { SectionProps } from "../types";

export function DashboardSection({ section }: SectionProps) {
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const metrics = section.items.filter((item) => item.value);
  return (
    <CollectionFrame section={section} type="dashboard" view="dashboard">
      {section.items.length > 0 && (
        <div className="grid gap-md">
          {metrics.length > 0 && (
            <div className="grid gap-s">
              {metrics.map((item) => (
                <MetricCard
                  change={item.period}
                  className="max-w-none"
                  key={item.id}
                  label={item.title}
                  value={item.value}
                  view="compact"
                />
              ))}
            </div>
          )}
          <ul
            aria-label={section.title}
            className="m-0 grid list-none divide-y divide-border rounded-xl border bg-card p-md"
          >
            {section.items.map((item) => (
              <li className="grid gap-xs py-s sm:grid-cols-[minmax(0,1fr)_auto]" key={item.id}>
                <div className="min-w-0">
                  <strong>
                    {safeLink(item.url) ? <a href={item.url}>{item.title}</a> : item.title}
                  </strong>
                  {item.body && (
                    <div className="whitespace-pre-line text-sm text-muted-foreground">
                      {item.body}
                    </div>
                  )}
                  {item.details?.length ? (
                    <div className="text-sm text-muted-foreground">{item.details.join(" · ")}</div>
                  ) : null}
                </div>
                {item.period && (
                  <span className="text-sm text-muted-foreground">{item.period}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </CollectionFrame>
  );
}
