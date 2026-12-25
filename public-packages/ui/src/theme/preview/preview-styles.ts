/** Browser chrome shared by the miniature previews. */
export const previewMonoClass =
  "font-[family-name:var(--font-geist-mono,ui-monospace),monospace] leading-[normal]";

export const previewChromeClass = `flex items-center justify-between gap-[10px] border-b border-border bg-secondary px-[15px] py-[14px] text-[8px] text-muted-foreground max-[381px]:text-[6px] ${previewMonoClass}`;

export const previewDotsClass =
  "flex gap-[4px] [&>i]:size-[5px] [&>i]:rounded-[50%] [&>i]:bg-muted-foreground";
