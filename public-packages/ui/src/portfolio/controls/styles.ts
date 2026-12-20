import { eyebrowClass } from "../../typography/eyebrow";

export const languageSettingsEditorStyles = {
  description: "full-width col-span-full max-w-prose text-sm leading-relaxed text-muted-foreground",
  panel:
    "editor-card editor-fields grid min-w-0 gap-md rounded-xl border border-border/75 bg-card p-md sm:grid-cols-2 [&>h2]:col-span-full [&>h2]:text-lg [&>h2]:font-semibold",
} as const;

export const portfolioTypePickerStyles = {
  fieldset:
    "my-[30px] min-w-0 border-0 p-0 [&_legend]:mb-3.5 [&_legend]:text-2xl [&_legend]:font-semibold [&>p]:mb-[26px] [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-muted-foreground",
  option:
    "grid cursor-pointer grid-cols-[20px_1fr] gap-3 rounded-xl border border-border bg-card p-[22px] data-[selected=true]:border-primary data-[selected=true]:shadow-[0_0_0_1px_var(--primary)] [&_[data-slot=radio-group-item]]:row-start-2 [&_[data-slot=radio-group-item]]:self-center [&_strong]:col-start-2 [&_strong]:text-lg [&>span:not([data-type])]:col-span-full [&>span:not([data-type])]:text-[13px] [&>span:not([data-type])]:leading-relaxed [&>span:not([data-type])]:text-muted-foreground [&>small]:col-span-full [&>small]:text-[11px] [&>small]:leading-relaxed [&>small]:text-muted-foreground",
  options: "grid grid-cols-2 gap-5 max-[600px]:grid-cols-1",
  preview:
    "group col-span-full block h-[155px] overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)] rounded-md border border-border bg-background p-5 data-[type=consultant]:relative data-[type=consultant]:pl-[45%] data-[type=consultant]:before:absolute data-[type=consultant]:before:top-5 data-[type=consultant]:before:left-5 data-[type=consultant]:before:h-[90px] data-[type=consultant]:before:w-1/4 data-[type=consultant]:before:bg-[color-mix(in_srgb,var(--primary)_15%,transparent)] data-[type=consultant]:before:content-[''] data-[type=minimal]:px-[25%]",
  previewGrid:
    "mt-[18px] grid grid-cols-2 gap-2 group-data-[type=engineer]:grid-cols-[0.8fr_1fr] group-data-[type=engineer]:[&_i:first-child]:row-span-2 group-data-[type=engineer]:[&_i:first-child]:h-[110px] group-data-[type=designer]:grid-cols-3 group-data-[type=consultant]:grid-cols-1 group-data-[type=consultant]:[&_i]:h-3 group-data-[type=minimal]:flex group-data-[type=minimal]:flex-col group-data-[type=minimal]:gap-3 group-data-[type=minimal]:[&_i]:h-1 group-data-[type=minimal]:[&_i]:border-0 group-data-[type=minimal]:[&_i]:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)] group-data-[type=trainer]:grid-cols-1 group-data-[type=trainer]:[&_i]:h-[22px] group-data-[type=creator]:grid-cols-2 group-data-[type=creator]:[&_i:first-child]:col-span-full group-data-[type=creator]:[&_i:first-child]:h-9 [&_i]:block [&_i]:h-[55px] [&_i]:border [&_i]:border-[color-mix(in_srgb,var(--primary)_30%,transparent)] [&_i]:bg-[color-mix(in_srgb,var(--primary)_15%,transparent)]",
  previewSubtitle:
    "mb-[9px] block h-[5px] w-[40%] bg-[color-mix(in_srgb,var(--foreground)_50%,transparent)] opacity-50",
  previewTitle:
    "mb-[9px] block h-3 w-[65%] bg-[color-mix(in_srgb,var(--foreground)_50%,transparent)] group-data-[type=designer]:h-6 group-data-[type=designer]:w-[90%]",
} as const;

export const profileFieldsStyles = {
  eyebrow: eyebrowClass,
  heading:
    "editor-section-heading mb-5 flex flex-wrap items-center justify-between gap-4 max-[767px]:items-start [&_h2]:my-1 [&_h2]:mb-2 [&_h2]:text-[clamp(1.375rem,2.6vw,1.875rem)] [&_h2]:leading-[1.17] [&_h2]:font-[670] [&_h2]:tracking-[-0.035em] [&_p:not(.eyebrow)]:max-w-[62ch] [&_p:not(.eyebrow)]:text-[0.9375rem] [&_p:not(.eyebrow)]:leading-normal [&_p:not(.eyebrow)]:text-muted-foreground",
} as const;

export const fieldVisibilityStyles = {
  checkbox:
    "editor-checkbox flex items-center gap-2.5 text-xs text-muted-foreground [&_input]:size-4 [&_input]:accent-primary",
} as const;

export const collectionEditorStyles = {
  element1: "editor-collection grid min-w-0 gap-sm",
  element2: profileFieldsStyles.heading,
  element5: "editor-card m-0 min-w-0 rounded-xl border border-border/75 bg-card p-md",
  element6:
    "editor-card-heading mb-sm flex min-w-0 flex-wrap items-center justify-between gap-xs border-b border-border/60 pb-sm [&_h3]:min-w-0 [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:wrap-anywhere",
  element7: "editor-collection-actions flex flex-wrap items-center gap-xs",
  element9:
    "editor-fields grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-sm [&_.editor-field]:grid [&_.editor-field]:min-w-0 [&_.editor-field]:gap-xs [&_.editor-field]:text-sm [&_.editor-field.full-width]:col-span-full [&_.editor-field_small]:text-xs [&_.editor-field_small]:text-muted-foreground",
} as const;

export const optionsEditorStyles = { element1: collectionEditorStyles.element9 } as const;

export const editorPanelStyles = {
  checkbox:
    "mt-0.5 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  choice:
    "flex min-w-0 items-start gap-s rounded-lg border border-border bg-foreground/5 px-sm py-s text-sm leading-snug wrap-anywhere has-checked:border-primary/30",
  description: "text-sm leading-relaxed text-muted-foreground",
  legend: "px-xs text-sm font-semibold",
  panel:
    "ui-editor-panel grid min-w-0 gap-sm rounded-xl border border-border/75 bg-card px-md pt-sm pb-md text-card-foreground",
} as const;

export const contentEditorStyles = {
  element1: "section-library-editor grid min-w-0 gap-sm",
} as const;
