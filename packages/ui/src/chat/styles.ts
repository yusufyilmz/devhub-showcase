import type { CSSProperties } from "react";

import { cva } from "class-variance-authority";

export const chatVariants = cva(
  "relative overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)] backdrop-blur-xl",
  {
    defaultVariants: {
      shadow: "md",
      size: "md",
      variant: "default",
    },
    variants: {
      shadow: {
        lg: "shadow-[var(--shadow-2xl)]",
        md: "shadow-[var(--shadow-xl)]",
        none: "shadow-none",
        sm: "shadow-[var(--shadow-md)]",
        xl: "shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]",
      },
      size: {
        lg: "rounded-[var(--radius-2xl)]",
        md: "rounded-[var(--radius-xl)]",
        sm: "rounded-[var(--radius-lg)]",
      },
      variant: {
        card: "bg-gradient-to-br from-[var(--card)] to-[var(--card)]/80 border border-[var(--border)] shadow-[var(--shadow-2xl)]",
        default:
          "bg-gradient-to-br from-[var(--background)] to-[var(--card)] border border-[var(--border)] shadow-[var(--shadow-xl)]",
        ghost: "bg-transparent",
      },
    },
  },
);

export const chatHeaderStyles = {
  chatHeader:
    "w-full p-[var(--spacing-lg)] bg-gradient-to-r from-[var(--background)] to-[var(--card)] backdrop-blur-xl shadow-[var(--shadow-sm)] relative overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]",
  chatHeader2: "w-full",
  element1: "absolute inset-0 bg-gradient-to-r from-[var(--primary)]/5 to-transparent opacity-50",
  element2: "w-full relative z-10",
  element3: "ring-2 ring-[var(--primary)]/20 shadow-[var(--shadow-md)]",
  element4: "flex-1",
  element5: "text-[var(--foreground)] font-bold",
  element6: "text-[var(--muted-foreground)] text-sm",
  element7: "text-[var(--muted-foreground)] text-xs",
  element8: "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
  element9: "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
} as const;

export const chatInputStyles = {
  chatInput:
    "w-full p-[var(--spacing-lg)] bg-gradient-to-r from-[var(--background)] to-[var(--card)] backdrop-blur-xl shadow-[var(--shadow-sm)] relative overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]",
  chatInput2: "w-full",
  element1: "absolute inset-0 bg-gradient-to-r from-[var(--primary)]/5 to-transparent opacity-30",
  element2: "w-full relative z-10",
  element3:
    "resize-none min-h-[120px] rounded-[var(--radius-lg)] border-2 border-[var(--border)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all duration-300 bg-[var(--background)]/90 backdrop-blur-sm shadow-[var(--shadow-sm)]",
  element4:
    "px-[var(--spacing-lg)] py-[var(--spacing-md)] rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/90 hover:from-[var(--primary)]/90 hover:to-[var(--primary)]/80",
  element5: "font-semibold text-[var(--primary-foreground)]",
  element6: "text-[var(--muted-foreground)]",
  element7: "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
} as const;

export const chatMessageBubbleStyles = {
  chatMessageBubble: "group mb-4",
  chatMessageBubble2: "justify-end",
  chatMessageBubble3: "justify-start",
  chatMessageBubble4:
    "max-w-[70%] rounded-lg transition-all duration-300 shadow-lg [--notification-tone:var(--primary)] backdrop-blur-md relative overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)] border-2 flex flex-col",
  chatMessageBubble5:
    "bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 text-white shadow-blue-500/30 border-blue-400",
  chatMessageBubble6: "bg-white text-gray-800 shadow-md border-gray-200",
  element1: "absolute inset-0 opacity-5",
  element2: "absolute inset-0 bg-gradient-to-br from-white/20 to-transparent",
  element3: "px-4 py-2 border-b border-white/10 relative z-10",
  element4: "ring-2 ring-white/30 shadow-md",
  element5: "font-semibold text-gray-800",
  element6: "text-gray-500 text-xs",
  element7: "opacity-70 text-sm font-medium",
  element8: "px-4 py-3 flex-1 relative z-10",
  element9: "whitespace-pre-wrap leading-relaxed",
  element10: "px-4 py-2 border-t border-white/10 relative z-10",
  element11: "opacity-80 text-sm",
  element12: "opacity-60 text-xs font-medium",
} as const;

export const chatTypingIndicatorStyles = {
  chatTypingIndicator: "justify-start mb-6",
  element1:
    "max-w-[70%] rounded-[var(--radius-lg)] px-[var(--spacing-md)] py-[var(--spacing-md)] bg-[var(--card)] text-[var(--foreground)] shadow-[var(--shadow-md)] border border-[var(--border)]/50 relative overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]",
  element2: "absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-transparent opacity-50",
  element3: "relative z-10",
  element4: "bg-[var(--primary)] animate-bounce [animation-delay:150ms]",
  element5: "bg-[var(--primary)] animate-bounce [animation-delay:150ms]",
  element6: "bg-[var(--primary)] animate-bounce [animation-delay:150ms]",
  element7: "text-[var(--muted-foreground)] font-medium",
} as const;

export const chatStyles = {
  chat: "flex flex-col h-full w-full",
  chat2: "w-full",
  chat3: "h-full",
  element1: "border-b border-[var(--border)]",
  element2:
    "min-h-0 flex-1 p-[var(--spacing-sm)] overflow-y-auto bg-gradient-to-b from-[var(--muted)]/20 to-[var(--background)]",
  element3: "min-h-0",
  element4: "h-48",
  element5:
    "bg-gradient-to-br from-[var(--primary)]/10 to-[var(--primary)]/20 shadow-[var(--shadow-md)]",
  element6: "text-[var(--primary)]",
  element7: "text-[var(--foreground)] font-bold",
  element8: "text-[var(--muted-foreground)] text-center",
  element9: "border-t border-[var(--border)]",
} as const;

export const chatComposerStyles = {
  badge:
    "inline-flex items-center gap-1.5 rounded-[7px] border border-primary/20 bg-primary/[0.08] px-2.5 py-[5px] text-[11px] font-bold text-[color-mix(in_srgb,var(--primary)_45%,var(--foreground))] [&_svg]:size-[15px] [&_svg]:text-primary",
  element1:
    "studio-chat-composer [display:flex] [gap:var(--spacing-xs)] [align-items:end] [padding:var(--spacing-xs)] [background:var(--card)] [border:1px_solid_var(--border)] [border-radius:var(--radius-2xl)] [box-shadow:var(--shadow-sm)] [&[data-has-controls='true']]:[display:grid] [&[data-has-controls='true']_textarea]:[grid-column:1_/_-1] [&[data-busy='true']_.studio-chat-send]:[color:var(--foreground)]",
  element2: "sr-only",
  element3: "studio-chat-send",
  hint: "text-[11px] text-muted-foreground [@media(hover:none)]:hidden [&_kbd]:me-0.5 [&_kbd]:font-[inherit] [&_kbd]:font-bold [&_kbd]:text-foreground/80",
  /** Chat-window composer: message on top, toolbar below, ring on focus. */
  stacked:
    "chat-window-composer grid gap-[9px] rounded-[17px] border border-border bg-[linear-gradient(160deg,var(--card),color-mix(in_srgb,var(--card)_82%,var(--background))_72%)] pt-[15px] pe-[13px] pb-3 ps-[17px] text-foreground shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_6%,transparent),0_9px_30px_color-mix(in_srgb,var(--foreground)_8%,transparent),0_0_30px_color-mix(in_srgb,var(--primary)_6%,transparent)] transition-[border-color,box-shadow] duration-150 focus-within:border-primary/35 motion-reduce:transition-none",
  stackedInput:
    "block min-h-[52px] max-h-[180px] w-full resize-none rounded-none border-0 bg-transparent px-[3px] py-px text-base leading-[1.6] shadow-none outline-none placeholder:text-muted-foreground outline-none! focus-visible:ring-0 focus-visible:outline-none! md:text-base dark:bg-transparent",
  stackedSend:
    "grid size-[39px] shrink-0 place-items-center rounded-[10px] border border-primary-foreground/20 bg-primary p-0 text-primary-foreground shadow-[0_2px_10px_color-mix(in_srgb,var(--primary)_20%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--primary-foreground)_20%,transparent)] transition-[background-color,box-shadow] duration-150 hover:bg-[color-mix(in_srgb,var(--primary)_80%,var(--primary-foreground))] disabled:bg-primary/55 disabled:opacity-100 disabled:shadow-none [@media(hover:none)]:size-11 motion-reduce:transition-none",
  toolbar: "flex items-center justify-between gap-3",
  toolbarEnd: "flex shrink-0 items-center gap-[13px]",
  toolbarStart: "flex min-w-0 flex-wrap items-center gap-2",
} as const;

export const chatSidebarStyles = {
  chatSidebar:
    "w-80 border-r border-[var(--border)] bg-[var(--card)]/60 backdrop-blur-2xl overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]",
  chatSidebar2:
    "w-full justify-start gap-4 rounded-none border-0 p-4 text-left transition-all duration-200",
  chatSidebar3: "bg-[var(--primary)]/10 text-[var(--primary)] border-r-2 border-[var(--primary)]",
  chatSidebar4: "hover:bg-[var(--muted)]/50 text-[var(--foreground)]",
  element1: "border-b border-[var(--border)]",
  element2:
    "bg-gradient-to-br from-[var(--primary)] via-[var(--primary)]/90 to-[var(--primary)]/80 shadow-[var(--primary)]/30",
  element3: "text-sm font-bold text-white",
  element4: "font-bold text-[var(--foreground)]",
  element5: "text-[var(--muted-foreground)] leading-relaxed",
  element6: "border-b border-[var(--border)]",
  element7:
    "w-full bg-[var(--background)]/80 border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20",
  element8: "border-b border-[var(--border)]",
  element9:
    "w-full justify-start gap-4 rounded-2xl hover:bg-gradient-to-r hover:from-[var(--primary)]/10 hover:to-[var(--accent)]/10 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg [--notification-tone:var(--primary)] border-2 border-[var(--border)] hover:border-[var(--primary)]/30",
  element10:
    "bg-gradient-to-br from-[var(--primary)] via-[var(--primary)]/90 to-[var(--primary)]/80 shadow-[var(--primary)]/30",
  element11: "text-lg font-bold text-white",
  element12: "font-semibold",
  element13: "flex-1 overflow-y-auto",
  element14: "border-b border-[var(--border)] last:border-b-0",
  element15: "bg-[var(--muted)]/30",
  element16: "font-semibold text-[var(--muted-foreground)] uppercase tracking-wide",
  element17: "min-w-0 flex-1",
  element18: "mb-1",
  element19: "font-semibold truncate",
  element20: "text-[var(--muted-foreground)] truncate",
  element21: "border-t border-[var(--border)]",
  element22: "w-full",
  element23: "text-[var(--muted-foreground)]",
  element24: "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
} as const;

export const studioChatScreenStyles = {
  brandDivider: "hidden h-5 w-px shrink-0 bg-border min-[371px]:block",
  element1:
    "studio-chat-screen h-dvh max-h-dvh w-full max-w-dvw overflow-hidden text-foreground bg-background",
  element7: "studio-chat-main [display:flex] [flex-direction:column] [min-width:0] [height:100%]",
  element9:
    "studio-chat-subtitle hidden truncate text-[13px] font-semibold text-muted-foreground min-[371px]:inline",
  /** Holds the chat window in the height left under the header; nothing here scrolls. */
  element11: "studio-chat-body min-h-0 flex-1 overflow-hidden",
  element15: "studio-chat-progress [font-size:var(--text-sm)] [color:var(--muted-foreground)]",
  element19: "studio-chat-error [font-size:var(--text-sm)] [color:var(--destructive)]",
  /**
   * One look for the header's page actions (editor link, Save draft, New chat): the bordered
   * header button from the design, with the icon in the accent. `actions` from callers are
   * restyled through the group so a passed-in Button matches.
   */
  headerAction:
    "inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-foreground/10 bg-card/70 px-3.5 text-[13px] font-semibold whitespace-nowrap text-foreground no-underline transition-colors duration-150 hover:border-primary/40 hover:bg-primary/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none max-sm:w-9 max-sm:px-0 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-primary",
  headerActionLabel: "max-sm:sr-only",
  headerActions:
    "flex items-center gap-2 [&>button]:h-9 [&>button]:rounded-[10px] [&>button]:border-foreground/10 [&>button]:bg-card/70 [&>button]:px-3.5 [&>button]:text-[13px] [&>button]:font-semibold [&>button]:shadow-none [&>button:hover]:border-primary/40 [&>button:hover]:bg-primary/[0.06] [&>button_svg]:text-primary max-sm:[&>button]:w-9 max-sm:[&>button]:px-0",
  headerDivider: "mx-1 hidden h-5 w-px shrink-0 bg-foreground/10 sm:block",
} as const;

export const chatTypingIndicatorInlineStyle1: CSSProperties = { animationDelay: "0.1s" };

export const chatTypingIndicatorInlineStyle2: CSSProperties = { animationDelay: "0.2s" };
