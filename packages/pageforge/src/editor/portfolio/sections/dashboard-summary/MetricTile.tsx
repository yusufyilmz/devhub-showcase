import { Card } from "@mydevstudio/ui/card";

export type MetricTileProps = {
  label: string;
  value: string;
  period?: string;
  layout?: "wide" | "narrow";
};

export function MetricTile({ label, value, period, layout = "wide" }: MetricTileProps) {
  return (
    <Card
      asChild
      className={
        layout === "narrow"
          ? "grid min-h-[10.375rem] min-w-0 content-center gap-xs p-md"
          : "grid min-h-[12.4375rem] min-w-0 content-center gap-sm p-lg"
      }
      interaction="static"
      layout="plain"
    >
      <dl>
        <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
        <dd className="m-0 text-4xl font-semibold tracking-tight tabular-nums">{value}</dd>
        {period && (
          <dd className="m-0 font-mono text-xs text-muted-foreground uppercase">{period}</dd>
        )}
      </dl>
    </Card>
  );
}
