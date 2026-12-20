import type { ReactNode } from "react";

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

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../collections/accordion";
import { Steps } from "../../collections/steps";
import { Avatar } from "../../feedback/avatar";
import { Badge } from "../../feedback/badge";
import { cn } from "../../styles/cn";
import { getNameInitials } from "../../utils/initials";

type Icon = keyof typeof icons;

export type ListItem = {
  title: string;
  body?: string;
  highlight?: boolean;
  icon?: Icon;
  meta?: string;
  url?: string;
};

export type ListLabels = { choose: string; popular: string };
export type ListData = { body?: string; items: readonly ListItem[]; labels?: ListLabels };

/** Brand marks are not bundled, so platforms use a fitting glyph next to their name. */
const icons = {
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
} satisfies Record<string, LucideIcon>;

const muted = "whitespace-pre-wrap wrap-break-word leading-relaxed text-muted-foreground";
const tile = "grid border-border p-lg shadow-xs";

/** Stable keys from titles; repeated titles get an occurrence suffix. */
function keyed(items: readonly ListItem[]) {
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

function itemTitle({ title, url }: ListItem, className = "underline-offset-4 hover:underline") {
  return url ? (
    <a className={className} href={url}>
      {title}
    </a>
  ) : (
    title
  );
}

function Features({ items }: { items: readonly ListItem[] }) {
  return (
    <ul className="grid gap-md @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">
      {keyed(items).map(({ item, key }) => (
        <Card asChild className={cn(tile, "content-start gap-sm")} key={key}>
          <li>
            <IconTile icon={item.icon} />
            <h3 className="wrap-break-word text-lg font-semibold tracking-tight">
              {itemTitle(item)}
            </h3>
            {item.meta && (
              <Badge className="w-fit" variant="secondary">
                {item.meta}
              </Badge>
            )}
            {item.body && <p className={muted}>{item.body}</p>}
          </li>
        </Card>
      ))}
    </ul>
  );
}

function Pricing({ items, labels }: ViewProps) {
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
        <Card
          asChild
          className={cn(
            tile,
            "content-start",
            item.highlight && "border-primary ring-1 ring-primary",
          )}
          key={key}
        >
          <li>
            <div className="flex flex-wrap items-center justify-between gap-xs">
              <h3 className="wrap-break-word text-lg font-semibold">{item.title}</h3>
              {item.highlight && <Badge>{labels?.popular ?? "Most popular"}</Badge>}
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
              <Button
                className="mt-auto w-full"
                href={item.url}
                variant={item.highlight ? "default" : "outline"}
              >
                {labels?.choose ?? "Get started"}
              </Button>
            )}
          </li>
        </Card>
      ))}
    </ul>
  );
}

function Testimonials({ items }: { items: readonly ListItem[] }) {
  return (
    <ul className="grid gap-md @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">
      {keyed(items).map(({ item, key }) => (
        <li key={key}>
          <Card asChild className={cn(tile, "h-full content-between")}>
            <figure>
              <div className="grid gap-sm">
                <Quote aria-hidden className="size-6 text-primary" />
                {item.body && (
                  <blockquote className="whitespace-pre-wrap wrap-break-word text-lg leading-relaxed">
                    {item.body}
                  </blockquote>
                )}
              </div>
              <figcaption className="flex items-center gap-sm">
                <Avatar
                  aria-hidden
                  className="font-semibold shadow-none"
                  initials={getNameInitials(item.title)}
                  size="lg"
                />
                <span className="grid min-w-0">
                  <span className="wrap-break-word font-semibold">{item.title}</span>
                  {item.meta && (
                    <span className="wrap-break-word text-muted-foreground text-sm">
                      {item.meta}
                    </span>
                  )}
                </span>
              </figcaption>
            </figure>
          </Card>
        </li>
      ))}
    </ul>
  );
}

function Stats({ items }: { items: readonly ListItem[] }) {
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

function Faq({ items }: { items: readonly ListItem[] }) {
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

function Links({ items }: { items: readonly ListItem[] }) {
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
              <Button
                className="h-auto min-h-12 w-full gap-sm whitespace-normal rounded-full px-lg py-sm shadow-xs"
                href={item.url}
                variant={item.highlight ? "default" : "outline"}
              >
                {content}
              </Button>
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

function Logos({ items }: { items: readonly ListItem[] }) {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-(--spacing-xl) gap-y-(--spacing-md)">
      {keyed(items).map(({ item, key }) => (
        <li
          className="flex items-center gap-xs text-xl font-semibold tracking-tight text-muted-foreground"
          key={key}
        >
          <ItemIcon icon={item.icon} />
          {itemTitle(item, "hover:text-foreground")}
        </li>
      ))}
    </ul>
  );
}

type ViewProps = Pick<ListData, "items" | "labels">;
const views = {
  faq: Faq,
  features: Features,
  links: Links,
  logos: Logos,
  pricing: Pricing,
  stats: Stats,
  steps: ({ items }) => (
    <Steps
      items={keyed(items).map(({ item, key }) => ({
        content: (
          <div className="grid min-w-0 gap-xs pt-xs text-base font-normal text-foreground">
            {item.meta && (
              <p className="font-mono text-muted-foreground text-xs uppercase tracking-wider">
                {item.meta}
              </p>
            )}
            <h3 className="wrap-break-word text-lg font-semibold">{itemTitle(item)}</h3>
            {item.body && <p className={muted}>{item.body}</p>}
          </div>
        ),
        icon: item.icon && <ItemIcon icon={item.icon} />,
        id: key,
        title: item.title,
      }))}
    />
  ),
  testimonials: Testimonials,
} satisfies Record<string, (props: ViewProps) => ReactNode>;

/** Variants that read best with a centred heading. */
export const centeredListVariants: ReadonlySet<string> = new Set([
  "logos",
  "pricing",
  "stats",
  "links",
]);

export function ListContent({
  section: { body, items, labels },
  variant,
}: {
  section: ListData;
  variant: string;
}) {
  if (!body && !items.length) return null;
  const View = Object.hasOwn(views, variant) ? views[variant as keyof typeof views] : Features;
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
      {items.length > 0 && <View items={items} labels={labels} />}
    </div>
  );
}
