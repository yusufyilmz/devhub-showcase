import { buttonVariants } from "@mydevstudio/ui/button";

const editorPanel =
  "editor-card mb-md min-w-0 rounded-xl border border-border/75 bg-card p-md sm:p-lg";
const editorActions =
  "editor-actions flex min-w-0 flex-wrap items-center gap-s [&_button]:h-auto [&_button]:min-h-9 [&_button]:max-w-full [&_button]:whitespace-normal";

export const customSectionsEditorStyles = {
  element1: buttonVariants({ variant: "primary" }),
  element2: editorPanel,
  element3: editorActions,
  element4: buttonVariants({ variant: "subtle" }),
  element5: "danger-button bg-transparent text-xs text-destructive shadow-none",
} as const;

export const sectionOrderEditorStyles = {
  element1: editorPanel,
  element2: buttonVariants({ variant: "subtle" }),
} as const;

export const sectionSettingsEditorStyles = {
  element1: `${editorPanel} [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-semibold [&>p]:mb-6 [&>p]:max-w-[70ch] [&>p]:text-sm [&>p]:leading-7 [&>p]:text-muted-foreground`,
  inlinePanel: "mt-4 min-w-0 rounded-xl border border-border/75 bg-card [overflow-wrap:anywhere]",
  inlineSummary:
    "cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-foreground marker:text-muted-foreground hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-5",
} as const;

export const sectionTemplatesEditorStyles = {
  element1: `${editorPanel} template-library grid grid-cols-[minmax(0,1fr)] gap-md [&_input[type=file]]:max-w-full`,
  element2: editorActions,
  element3: buttonVariants({ variant: "subtle" }),
  element4: buttonVariants({ variant: "subtle" }),
  element5:
    "template-library-list m-0 grid list-none gap-sm p-0 [&>li]:flex [&>li]:min-w-0 [&>li]:flex-wrap [&>li]:items-center [&>li]:gap-s [&>li]:rounded-lg [&>li]:border [&>li]:border-border/75 [&>li]:p-sm",
  element6: editorPanel,
  element7: buttonVariants({ variant: "primary" }),
} as const;
