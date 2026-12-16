export const cvSectionStyles = {
  download:
    "h-auto min-h-10 w-full px-md py-xs text-center whitespace-normal @min-[40rem]:col-start-2 @min-[40rem]:row-start-1 @min-[40rem]:w-auto @min-[40rem]:justify-self-end",
  panel:
    "mx-auto grid max-w-6xl items-center gap-md px-md py-lg @min-[40rem]:grid-cols-2 @min-[40rem]:gap-xl @min-[40rem]:p-xl",
  paper:
    "mx-auto grid aspect-[1/1.294] w-full max-w-36 content-start gap-1.5 rounded-xs bg-white p-3 text-slate-950 shadow-sm",
  paperLine: "block h-0.5 w-full rounded-full bg-slate-300",
  paperShortLine: "block h-0.5 w-3/4 rounded-full bg-slate-300",
  paperSubheading: "mt-1 block h-1 w-2/5 rounded-full bg-slate-600",
  paperTitle: "text-sm leading-none font-semibold",
  preview:
    "rounded-md border border-border bg-background/40 p-md @min-[40rem]:col-start-1 @min-[40rem]:row-start-1",
  section: "@container w-full bg-main-light",
} as const;
