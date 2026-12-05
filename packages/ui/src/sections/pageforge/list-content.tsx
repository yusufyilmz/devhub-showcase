import type { ReactNode } from "react";

import { cn } from "cn";
import {
  AtSign,
  Briefcase,
  CalendarDays,
  Camera,
  ChartColumn,
  Check,
  Clock,
  Code,
  Coffee,
  Globe,
  Headphones,
  Heart,
  HeartHandshake,
  Lock,
  type LucideIcon,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  Palette,
  Phone,
  Play,
  Quote,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";

import type {
  PageForgeListItem,
  PageForgeListSection,
  pageForgeSectionRegistry,
} from "@shared/lib/schemas/pageforge";

import { StudioButton } from "../../buttons/studio-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/accordion";
import { Badge } from "../../components/badge";

type Icon = NonNullable<PageForgeListItem["icon"]>;

/** Brand marks are not bundled, so platforms use a fitting glyph next to their name. */
const icons: Record<Icon, LucideIcon> = {
  calendar: CalendarDays,
  camera: Camera,
  chart: ChartColumn,
  check: Check,
  clock: Clock,
  code: Code,
  email: Mail,
  facebook: Users,
  github: Code,
  heart: Heart,
  instagram: Camera,
  linkedin: Briefcase,
  location: MapPin,
  music: Headphones,
  onlyfans: Lock,
  palette: Palette,
  patreon: HeartHandshake,
  phone: Phone,
  podcast: Mic,
  shield: ShieldCheck,
  shop: ShoppingBag,
  sparkles: Sparkles,
  spotify: Headphones,
  star: Star,
  telegram: Send,
  tiktok: Play,
  tip: Coffee,
  users: Users,
  website: Globe,
  whatsapp: MessageCircle,
  x: AtSign,
  youtube: Play,
  zap: Zap,
};

const copy = {
  en: { choose: "Get started", popular: "Most popular" },
  tr: { choose: "Başla", popular: "En popüler" },
} as const;

const muted = "whitespace-pre-wrap wrap-break-word leading-relaxed text-muted-foreground";
const tile = "rounded-xl border border-border bg-card p-lg shadow-xs";

/** Stable keys from titles; repeated titles get an occurrence suffix. */
function keyed(items: PageForgeListItem[]) {
  const seen = new Map<string, number>();
  return items.map((item) => {
    const count = (seen.get(item.title) ?? 0) + 1;
    seen.set(item.title, count);
    return { item, key: `${item.title}#${count}` };
  });
}

function ItemIcon({ icon, className }: { icon?: Icon; className?: string }) {
  if (!icon) return null;
  const Glyph = icons[icon];
  return <Glyph aria-hidden className={cn("size-5 shrink-0", className)} />;
}

function IconTile({ icon }: { icon?: Icon }) {
  return icon ? (
    <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
      <ItemIcon icon={icon} />
    </span>
  ) : null;
}

function Features({ items }: { items: PageForgeListItem[] }) {
  return (
    <ul className="grid gap-md @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">
      {keyed(items).map(({ item, key }) => (
        <li className={cn(tile, "grid content-start gap-sm")} key={key}>
          <IconTile icon={item.icon} />
          <h3 className="wrap-break-word text-lg font-semibold tracking-tight">
            {item.url ? (
              <a className="underline-offset-4 hover:underline" href={item.url}>
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h3>
          {item.meta && (
            <Badge className="w-fit" variant="secondary">
              {item.meta}
            </Badge>
          )}
          {item.body && <p className={muted}>{item.body}</p>}
        </li>
      ))}
    </ul>
  );
}

function Pricing({ items, language }: { items: PageForgeListItem[]; language: "en" | "tr" }) {
  const text = copy[language];
  return (
    <ul
      className={cn(
        "mx-auto grid w-full gap-md text-left",
        items.length > 1 && "@min-[40rem]:grid-cols-2",
        items.length > 2 && "@min-[64rem]:grid-cols-3",
        items.length === 1 && "max-w-md",
      )}
    >
      {keyed(items).map(({ item, key }) => (
        <li
          className={cn(
            tile,
            "relative grid content-start gap-md",
            item.highlight && "border-primary ring-1 ring-primary",
          )}
          key={key}
        >
          <div className="flex flex-wrap items-center justify-between gap-xs">
            <h3 className="wrap-break-word text-lg font-semibold">{item.title}</h3>
            {item.highlight && <Badge>{text.popular}</Badge>}
          </div>
          {item.meta && (
            <p className="wrap-break-word text-3xl font-semibold tracking-tight">{item.meta}</p>
          )}
          {item.body && (
            <ul className="grid gap-xs">
              {item.body
                .split("\n")
                .filter(Boolean)
                .map((line) => (
                  <li className="flex gap-xs text-muted-foreground" key={line}>
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                    <span className="wrap-break-word">{line}</span>
                  </li>
                ))}
            </ul>
          )}
          {item.url && (
            <StudioButton
              className="mt-auto w-full"
              href={item.url}
              variant={item.highlight ? "default" : "outline"}
            >
              {text.choose}
            </StudioButton>
          )}
        </li>
      ))}
    </ul>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function Testimonials({ items }: { items: PageForgeListItem[] }) {
  return (
    <ul className="grid gap-md @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">
      {keyed(items).map(({ item, key }) => (
        <li key={key}>
          <figure className={cn(tile, "grid h-full content-between gap-md")}>
            <div className="grid gap-sm">
              <Quote aria-hidden className="size-6 text-primary" />
              {item.body && (
                <blockquote className="whitespace-pre-wrap wrap-break-word text-lg leading-relaxed">
                  {item.body}
                </blockquote>
              )}
            </div>
            <figcaption className="flex items-center gap-sm">
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded-full bg-muted font-semibold text-muted-foreground text-sm"
              >
                {initials(item.title)}
              </span>
              <span className="grid min-w-0">
                <span className="wrap-break-word font-semibold">{item.title}</span>
                {item.meta && (
                  <span className="wrap-break-word text-muted-foreground text-sm">{item.meta}</span>
                )}
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

function Stats({ items }: { items: PageForgeListItem[] }) {
  return (
    <dl
      className={cn(
        "grid gap-lg text-center @min-[40rem]:grid-cols-2",
        items.length >= 3 && "@min-[64rem]:grid-cols-3",
        items.length >= 4 && "@min-[64rem]:grid-cols-4",
      )}
    >
      {keyed(items).map(({ item, key }) => (
        <div className="grid gap-xs" key={key}>
          <dt className="order-2 wrap-break-word text-muted-foreground">{item.title}</dt>
          <dd className="order-1 wrap-break-word text-4xl font-semibold tracking-tight @min-[64rem]:text-5xl">
            {item.meta ?? "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Faq({ items }: { items: PageForgeListItem[] }) {
  return (
    <Accordion className="rounded-xl border border-border bg-card px-lg" type="multiple">
      {keyed(items).map(({ item, key }, index) => (
        <AccordionItem key={key} value={String(index)}>
          <AccordionTrigger className="text-base">{item.title}</AccordionTrigger>
          <AccordionContent>
            <p className={muted}>{item.body}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

function Links({ items }: { items: PageForgeListItem[] }) {
  return (
    <ul className="mx-auto grid w-full max-w-md gap-sm">
      {keyed(items).map(({ item, key }) => {
        const content = (
          <>
            <ItemIcon icon={item.icon} />
            <span className="grid min-w-0 flex-1 text-center">
              <span className="wrap-break-word font-semibold">{item.title}</span>
              {item.meta && <span className="wrap-break-word text-xs opacity-80">{item.meta}</span>}
            </span>
            {item.icon && <span aria-hidden className="size-5 shrink-0" />}
          </>
        );
        return (
          <li key={key}>
            {item.url ? (
              <StudioButton
                className="h-auto min-h-12 w-full gap-sm whitespace-normal rounded-full px-lg py-sm shadow-xs"
                href={item.url}
                variant={item.highlight ? "default" : "outline"}
              >
                {content}
              </StudioButton>
            ) : (
              <span className="flex min-h-12 items-center gap-sm rounded-full border border-border bg-card px-lg py-sm">
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Logos({ items }: { items: PageForgeListItem[] }) {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-(--spacing-xl) gap-y-(--spacing-md)">
      {keyed(items).map(({ item, key }) => (
        <li
          className="flex items-center gap-xs text-xl font-semibold tracking-tight text-muted-foreground"
          key={key}
        >
          <ItemIcon icon={item.icon} />
          {item.url ? (
            <a className="hover:text-foreground" href={item.url}>
              {item.title}
            </a>
          ) : (
            item.title
          )}
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: PageForgeListItem[] }) {
  return (
    <ol className="grid">
      {keyed(items).map(({ item, key }, index) => (
        <li className="relative grid grid-cols-[auto_1fr] gap-md pb-lg last:pb-0" key={key}>
          {index < items.length - 1 && (
            <span aria-hidden className="absolute top-10 bottom-0 left-5 w-px bg-border" />
          )}
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-full border border-border bg-card font-mono text-sm text-primary"
          >
            {item.icon ? <ItemIcon icon={item.icon} /> : index + 1}
          </span>
          <div className="grid gap-xs pt-xs">
            {item.meta && (
              <p className="font-mono text-muted-foreground text-xs uppercase tracking-wider">
                {item.meta}
              </p>
            )}
            <h3 className="wrap-break-word text-lg font-semibold">{item.title}</h3>
            {item.body && <p className={muted}>{item.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

type ListVariant = (typeof pageForgeSectionRegistry.list)[number];
type ViewProps = { items: PageForgeListItem[]; language: "en" | "tr" };

const views: Record<ListVariant, (props: ViewProps) => ReactNode> = {
  faq: Faq,
  features: Features,
  links: Links,
  logos: Logos,
  pricing: Pricing,
  stats: Stats,
  steps: Steps,
  testimonials: Testimonials,
};

/** Variants that read best with a centred heading. */
export const centeredListVariants: ReadonlySet<string> = new Set([
  "logos",
  "pricing",
  "stats",
  "links",
]);

export function PageForgeListContent({
  section,
  variant,
  language,
}: {
  section: PageForgeListSection;
  variant: string;
  language?: string;
}) {
  const { body, items } = section;
  if (!body && !items.length) return null;
  const locale = language?.startsWith("tr") ? "tr" : "en";
  const View = views[variant as ListVariant] ?? Features;
  return (
    <div className="grid gap-lg">
      {body && (
        <p
          className={cn(
            muted,
            "max-w-prose text-lg",
            centeredListVariants.has(variant) && "mx-auto",
          )}
        >
          {body}
        </p>
      )}
      {items.length > 0 && <View items={items} language={locale} />}
    </div>
  );
}
