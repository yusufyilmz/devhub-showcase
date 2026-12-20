import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";
import { ActionGroup } from "@mydevstudio/ui/action-group";
import { Button } from "@mydevstudio/ui/button";
import { QuickLinkItem, QuickLinks } from "@mydevstudio/ui/quick-links";
import { SectionFooter } from "@mydevstudio/ui/section-footer";
import { SectionHeading } from "@mydevstudio/ui/section-heading";

type Body = PageForgeSectionDraft["document"];
type Region = NonNullable<Body["header"]>;
type Item = NonNullable<Region["actions"]>[number];
type Action = Extract<Item, { destination: unknown }>;
type Link = Extract<PageForgeSectionNode, { kind: "links" }>["items"][number];
type Host = { hrefForPage: (id: string) => string | undefined };

// Keep every original action unless the entire row can be represented as tool links.
export function toolLinks(actions: Region["actions"]) {
  const labels = new Set<string>();
  const tools: { href: string; label: string }[] = [];
  for (const action of actions ?? []) {
    const links = "items" in action ? action.items : [action];
    for (const link of links) {
      if (
        link.destination.type !== "external" ||
        link.newTab ||
        ("disabled" in link && link.disabled) ||
        labels.has(link.label)
      )
        return [];
      labels.add(link.label);
      tools.push({ href: link.destination.url, label: link.label });
    }
  }
  return tools;
}

function destination(item: Link, host: Host) {
  const target = item.destination;
  const href =
    target.type === "page"
      ? host.hrefForPage(target.pageId)
      : target.type === "external"
        ? target.url
        : target.type === "node"
          ? `#node-${target.nodeId}`
          : `#${target.anchor}`;
  if (!href) return;
  return {
    href,
    rel: item.newTab ? "noopener noreferrer" : undefined,
    target: item.newTab ? "_blank" : undefined,
  };
}

export function link(item: Link, host: Host) {
  const props = destination(item, host);
  return props ? (
    <a {...props} className="min-w-0 wrap-anywhere underline" key={item.id}>
      {item.label}
    </a>
  ) : null;
}

const linkClasses = {
  grid: "grid min-w-0 grid-cols-1 gap-sm @min-[24rem]:grid-cols-2",
  row: "flex min-w-0 flex-wrap gap-md",
  stack: "flex min-w-0 flex-col gap-sm",
};

export function orderedLinks(
  items: Link[] | undefined,
  layout: NonNullable<Body["footer"]>["linksLayout"],
  host: Host,
) {
  const mode = layout ?? "row";
  const anchors = items?.map((item) => link(item, host)).filter(Boolean);
  return anchors?.length ? (
    <div className={linkClasses[mode]} data-links-layout={mode}>
      {anchors}
    </div>
  ) : null;
}

function button(item: Action, host: Host) {
  const props = {
    className: "h-auto min-h-11 max-w-full shrink whitespace-normal wrap-anywhere",
    "data-studio-button": item.kind === "studio-button" || undefined,
    size: item.size,
    variant: item.style ?? (item.kind === "studio-button" ? "primary" : "default"),
  };
  if (item.disabled)
    return (
      <Button {...props} disabled key={item.id}>
        {item.label}
      </Button>
    );
  const target = destination(item, host);
  return target ? (
    <Button {...props} {...target} key={item.id}>
      {item.label}
    </Button>
  ) : null;
}

function action(item: Item, host: Host, stack: boolean, context?: string) {
  if (item.kind === "quick-links") {
    const links = item.items.flatMap((entry) => {
      const target = destination(entry, host);
      return target ? [{ ...target, id: entry.id, title: entry.label }] : [];
    });
    if (!links.length) return null;
    return (
      <QuickLinks
        aria-label={[context, ...links.map((l) => l.title)].filter(Boolean).join(" · ")}
        className="w-full"
        key={item.id}
        layout={stack ? "column" : "row"}
      >
        {links.map(({ id, ...props }) => (
          <QuickLinkItem {...props} key={id} />
        ))}
      </QuickLinks>
    );
  }
  if (item.kind === "action-group") {
    const buttons = item.items.map((entry) => button(entry, host)).filter(Boolean);
    return buttons.length ? (
      <ActionGroup key={item.id} layout={stack ? "stacked" : "inline"}>
        {buttons}
      </ActionGroup>
    ) : null;
  }
  return button(item, host);
}

export function actions(
  items: Region["actions"],
  host: Host,
  region?: Pick<Region, "arrangement" | "wrap" | "showActions">,
  context?: string,
) {
  if (!items?.length || region?.showActions === false) return null;
  const stack = region?.arrangement === "stack";
  const children = items.map((item) => action(item, host, stack, context)).filter(Boolean);
  if (!children.length) return null;
  return (
    <ActionGroup
      className={region?.wrap === false && !stack ? "max-w-full flex-nowrap" : "max-w-full"}
      layout={stack ? "stacked" : "inline"}
    >
      {children}
    </ActionGroup>
  );
}

export function heading(header: Body["header"], id: string, host: Host) {
  if (!header || header.enabled === false) return null;
  const buttons = actions(header.actions, host, header);
  if (!header.title) {
    if (!header.eyebrow && !header.description && !buttons) return null;
    return (
      <div className="grid min-w-0 gap-sm">
        {header.eyebrow && <span>{header.eyebrow}</span>}
        {header.description && <p>{header.description}</p>}
        {buttons}
      </div>
    );
  }
  return (
    <SectionHeading
      accent={header.accent}
      actions={buttons}
      description={header.description}
      eyebrow={header.eyebrow}
      id={id}
      layout={header.layout}
      level={header.level ?? 2}
      stat={header.stat}
      textEffect={header.textEffect}
      title={header.title}
      variant={header.variant}
    />
  );
}

export function sectionFooter(footer: Body["footer"], host: Host) {
  if (!footer || footer.enabled === false) return null;
  const buttons = actions(footer.actions, host, footer);
  const links = orderedLinks(footer.links, footer.linksLayout, host);
  if (!buttons && !links && !footer.supportingText) return null;
  return (
    <SectionFooter
      actions={buttons}
      layout={footer.layout}
      links={links}
      showDivider={footer.showDivider}
      supportingText={footer.supportingText}
    />
  );
}
