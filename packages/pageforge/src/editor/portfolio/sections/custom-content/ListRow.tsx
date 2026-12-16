import type { ReactNode } from "react";
export function ListRow({ title, body }: { title: string; body: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-xs wrap-anywhere [&_a]:underline [&_pre]:overflow-x-auto">
      <h3 className="text-xl font-semibold tracking-tight @min-[64rem]:text-2xl">{title}</h3>
      <div className="grid gap-s leading-relaxed text-muted-foreground">{body}</div>
    </div>
  );
}
