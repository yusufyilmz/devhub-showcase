import { studioButtonClass } from "../../../../actions/studio-button";
import { eyebrowClass } from "../../../../typography";

export const skillsEditorStyles = {
  element1:
    "editor-card mb-[18px] rounded-[14px] border border-border bg-card p-7 max-[767px]:p-[18px]",
  element2:
    "editor-card-heading mb-6 flex items-center justify-between gap-5 border-b border-border pb-5 max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-3.5 [&_h3]:text-base [&_h3]:font-[550] [&_h3]:tracking-[-0.02em]",
  element3:
    "editor-field flex min-w-0 flex-col gap-[9px] text-xs text-muted-foreground [&_small]:text-[10px] [&_small]:leading-normal [&_small]:opacity-80",
  element4: "danger-button bg-transparent text-xs text-destructive shadow-none",
  element5:
    "editor-section-heading mb-5 flex flex-wrap items-center justify-between gap-4 max-[767px]:items-start [&_h2]:my-1 [&_h2]:mb-2 [&_h2]:text-[clamp(1.375rem,2.6vw,1.875rem)] [&_h2]:leading-[1.17] [&_h2]:font-[670] [&_h2]:tracking-[-0.035em] [&_p:not(.eyebrow)]:max-w-[62ch] [&_p:not(.eyebrow)]:text-[0.9375rem] [&_p:not(.eyebrow)]:leading-normal [&_p:not(.eyebrow)]:text-muted-foreground",
  element6: eyebrowClass,
  element7: studioButtonClass.subtle,
  element8: "form-error text-xs text-destructive",
} as const;
