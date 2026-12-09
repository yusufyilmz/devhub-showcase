/** Chat window from the "Refine Assistant Chat" design. Colors come from the active theme. */
export const chatWindowStyles = {
  assistantLabel:
    "mb-1 text-xs font-extrabold text-foreground [&_span]:font-semibold [&_span]:text-muted-foreground",
  assistantMark:
    "grid size-[30px] shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary",
  backdrop:
    "pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(ellipse_670px_445px_at_50%_calc(var(--chat-intro-top)+27px),color-mix(in_srgb,var(--primary)_16%,transparent)_0%,color-mix(in_srgb,var(--primary)_8%,transparent)_43%,transparent_100%)] before:absolute before:inset-0 before:bg-[radial-gradient(circle,var(--primary)_0.75px,transparent_1.1px)] before:bg-size-[22px_22px] before:bg-position-[center_5px] before:opacity-25 before:content-[''] before:[mask-image:radial-gradient(ellipse_690px_415px_at_50%_calc(var(--chat-intro-top)+47px),#000_5%,transparent_100%)] group-data-[started=true]/chat-window:opacity-55",
  composer:
    "@max-[600px]:mt-[27px] group-data-[fit=true]/chat-window:[@media(max-height:820px)]:mt-5",
  content: "relative mx-auto w-full max-w-[726px]",
  /**
   * Fit mode: intro, composer and starters from the top. `--chat-intro-top` (on the root) sets
   * the gap under the header and anchors the orbits and glow to the intro, so they move together.
   */
  contentFit: "flex h-full min-h-0 flex-col justify-start",
  conversation: "grid gap-0",
  /** Fit mode: the conversation takes the free height and scrolls on its own. */
  conversationFit: "min-h-0 flex-1 content-start overflow-y-auto overscroll-contain pe-1",
  conversationHeading:
    "mb-7 text-[clamp(26px,4vw,37px)] font-extrabold tracking-[-0.045em] text-foreground",
  description:
    "mt-[19px] text-[clamp(14px,2vw,16px)] leading-relaxed font-medium text-muted-foreground group-data-[fit=true]/chat-window:[@media(max-height:820px)]:mt-2 group-data-[fit=true]/chat-window:[@media(max-height:680px)]:hidden",
  emblem:
    "relative mx-auto grid size-[66px] place-items-center rounded-[20px] border border-primary/45 bg-[linear-gradient(150deg,color-mix(in_srgb,var(--primary)_32%,var(--card)),var(--card)_77%)] text-[color-mix(in_srgb,var(--primary)_55%,var(--foreground))] shadow-[inset_0_1px_0_color-mix(in_srgb,var(--primary-foreground)_20%,transparent),0_0_32px_color-mix(in_srgb,var(--primary)_19%,transparent),0_8px_17px_color-mix(in_srgb,var(--foreground)_12%,transparent)] after:absolute after:-inset-[7px] after:rounded-[25px] after:border after:border-primary/15 after:content-[''] [&_svg]:size-[33px] [&_svg]:drop-shadow-[0_0_6px_color-mix(in_srgb,var(--primary)_47%,transparent)] group-data-[fit=true]/chat-window:[@media(max-height:820px)]:hidden",
  eyebrow:
    "mx-auto mt-[25px] flex w-max max-w-full items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-[11px] py-1.5 font-mono text-[10px] leading-[1.2] font-semibold tracking-[0.135em] text-[color-mix(in_srgb,var(--primary)_55%,var(--foreground))] uppercase group-data-[fit=true]/chat-window:[@media(max-height:820px)]:mt-0",
  eyebrowDot:
    "size-[5px] shrink-0 rounded-full bg-primary shadow-[0_0_8px_color-mix(in_srgb,var(--primary)_63%,transparent)]",
  footer:
    "mt-3 text-center text-[11px] leading-[1.6] text-muted-foreground [&_a]:underline [&_p]:m-0",
  intro: "text-center",
  message:
    "mb-6 grid gap-[15px] text-sm leading-[1.65] wrap-anywhere data-[role=assistant]:flex data-[role=assistant]:max-w-[620px] data-[role=assistant]:items-start data-[role=assistant]:gap-[11px] data-[role=assistant]:text-foreground/80",
  messageText: "m-0 whitespace-pre-wrap",
  note: "mt-6 flex items-center justify-center gap-[7px] text-center text-[11px] font-semibold text-muted-foreground [&_svg]:shrink-0 [&_svg]:text-primary/70 group-data-[fit=true]/chat-window:[@media(max-height:820px)]:mt-3",
  noteDetails:
    "w-[min(22rem,calc(100vw-2rem))] grid gap-2 p-3 text-xs leading-relaxed text-muted-foreground [&_a]:underline [&_p]:m-0",
  noteTrigger:
    "grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-primary/10 data-[state=open]:text-primary",
  orbits:
    "absolute top-[calc(var(--chat-intro-top)-132px)] left-1/2 w-[clamp(710px,82vw,1050px)] max-w-none -translate-x-1/2 text-primary group-data-[started=true]/chat-window:opacity-50",
  root: "group/chat-window @container relative isolate px-6 pt-(--chat-intro-top) pb-[35px] [--chat-intro-top:clamp(46px,7.5vh,78px)] text-foreground @max-[600px]:px-[18px]",
  rootFit:
    "flex h-full min-h-0 flex-col overflow-hidden pb-[clamp(10px,2.5vh,35px)] [--chat-intro-top:clamp(14px,calc((100dvh-780px)*0.65),220px)] data-[started=true]:[--chat-intro-top:clamp(14px,3vh,40px)]",
  starter:
    "group/starter relative flex min-h-[109px] cursor-pointer flex-col items-start justify-start rounded-[13px] border border-border bg-[linear-gradient(145deg,var(--card),color-mix(in_srgb,var(--card)_85%,var(--background)))] px-[13px] pt-3 pb-[13px] text-start whitespace-normal transition-colors duration-150 hover:border-primary/45 hover:bg-[linear-gradient(145deg,color-mix(in_srgb,var(--primary)_9%,var(--card)),var(--card))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring aria-pressed:border-primary/60 motion-reduce:transition-none @max-[600px]:grid @max-[600px]:min-h-[63px] @max-[600px]:grid-cols-[30px_1fr] @max-[600px]:content-center @max-[600px]:gap-x-[11px] @max-[600px]:py-[9px] @max-[600px]:ps-[11px] @max-[600px]:pe-[34px] group-data-[fit=true]/chat-window:[@media(max-height:820px)]:min-h-0 group-data-[fit=true]/chat-window:[@media(max-height:820px)]:py-2.5",
  starterArrow:
    "absolute end-[13px] top-[15px] text-muted-foreground transition-[color,transform] duration-150 group-hover/starter:text-primary motion-reduce:transition-none rtl:-scale-x-100 @min-[601px]:group-hover/starter:translate-x-px @min-[601px]:group-hover/starter:-translate-y-px @max-[600px]:top-1/2 @max-[600px]:-translate-y-1/2",
  starterDetail: "mt-0.5 block text-xs font-medium text-muted-foreground @max-[600px]:mt-0",
  starterGrid: "grid grid-cols-3 gap-3 @max-[600px]:grid-cols-1 @max-[600px]:gap-2",
  starterHeading:
    "mb-3 flex items-center gap-[13px] font-mono text-[10px] leading-[1.4] font-semibold tracking-[0.14em] text-muted-foreground uppercase after:h-px after:flex-1 after:bg-[linear-gradient(90deg,var(--border),color-mix(in_srgb,var(--border)_35%,transparent))] after:content-[''] group-data-[fit=true]/chat-window:[@media(max-height:820px)]:mb-2",
  starterIcon:
    "grid size-[30px] shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary @max-[600px]:row-span-2 @max-[600px]:self-center",
  starters: "mt-[26px] group-data-[fit=true]/chat-window:[@media(max-height:820px)]:mt-4",
  starterTitle: "mt-2 block text-[13px] font-extrabold text-foreground @max-[600px]:mt-0",
  status: "mt-3 grid gap-1 text-center text-sm",
  thread: "grid",
  title:
    "mt-[15px] text-[clamp(39px,6.2vw,76px)] leading-[1.035] font-extrabold tracking-[-0.075em] text-balance text-foreground group-data-[fit=true]/chat-window:text-[clamp(30px,min(6.2vw,7.5vh),76px)]",
  titleAccent:
    "block bg-[linear-gradient(105deg,color-mix(in_srgb,var(--primary)_18%,var(--foreground))_28%,var(--primary)_74%)] bg-clip-text pb-[0.06em] text-transparent",
  userMessage:
    "mb-6 max-w-[min(88%,560px)] justify-self-end rounded-[13px_13px_4px] border border-primary/25 bg-primary/[0.08] px-[15px] py-2.5 text-sm leading-[1.65] whitespace-pre-wrap wrap-anywhere",
} as const;
