import { useId, useRef, useState } from "react";

import { useAnimate } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Briefcase,
  LayoutGrid,
  Menu,
  Palette,
  PanelsTopLeft,
} from "lucide-react";

import { ActionGroup } from "../../../actions/action-group";
import { Button } from "../../../actions/button";
import { Card } from "../../../cards/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../collections/disclosure-item";
import { List, ListItem } from "../../../collections/list";
import { ScrollButton } from "../../../effects/scroll-button";
import { AspectRatio } from "../../../layout/aspect-ratio";
import { Background } from "../../../layout/background";
import { Footer } from "../../../layout/footer";
import { Header } from "../../../layout/header";
import { Paper } from "../../../layout/paper";
import {
  type PreviewAppearance,
  type PreviewDevice,
  PreviewToolbar,
} from "../../../layout/preview-toolbar";
import { Resizable, type ResizableOrientation } from "../../../layout/resizable";
import { ScrollArea } from "../../../layout/scroll-area";
import { Separator } from "../../../layout/separator";
import { useMotionPreference } from "../../../motion/useMotionPreference";
import { Brand } from "../../../navigation/brand";
import { LanguageSelector } from "../../../navigation/language-selector";
import { QuickLinkItem, QuickLinks } from "../../../navigation/quick-links";
import { type ThemeMode, ThemeModeSwitch } from "../../../navigation/theme-mode-switch";
import { ThemeScope } from "../../../theme/theme-scope";
import { Typography } from "../../../typography/typography";
import { CollectionGrid } from "../collection-grid";
import { SectionBackground } from "../section-background";
import { SectionContent } from "../section-content";
import { SectionFooter } from "../section-footer";
import { SectionHeader } from "../section-header";
import { SectionHeading } from "../section-heading";
import { Section } from "./Section";

const services = [
  {
    body: "Interviews, synthesis and usability tests that turn assumptions into a clear direction.",
    description: "Understand your audience.",
    title: "Design research",
  },
  {
    body: "Clear flows, thoughtful interfaces and accessible experiences, ready for your team to build.",
    description: "Make complex things feel simple.",
    title: "Product design",
  },
  {
    body: "Reusable components and practical guidance that help your product grow with confidence.",
    description: "Create consistency that lasts.",
    title: "Design systems",
  },
] as const;
const heading = {
  description: "A focused set of services for teams building useful digital products.",
  eyebrow: "WHAT I DO",
  level: 3,
  title: "Thoughtful design, from idea to launch.",
} as const;
const invitation = "Have something in mind? Let's make it useful.";
const shortcuts = [
  { description: "Projects and outcomes", icon: LayoutGrid, title: "Selected work" },
  { description: "From idea to launch", icon: PanelsTopLeft, title: "The process" },
  { description: "Experience and approach", icon: Briefcase, title: "About me" },
  { description: "Start a conversation", icon: Activity, title: "Get in touch" },
];
const footerGroups = [
  { label: "Studio", links: ["Sign in", "Plans"] },
  { label: "Explore", links: ["Website examples", "Studio features", "How it works"] },
  { label: "Resources", links: ["Common questions", "Source on GitHub"] },
];
const languages = [
  { label: "English", value: "en" },
  { label: "Türkçe", value: "tr" },
];
const scrollRows = [
  "Draft overview",
  "Project settings",
  "Publishing options",
  "Advanced settings",
  "Team access",
];

function ServiceLinks({ compact }: { compact: boolean }) {
  return (
    <ActionGroup className={compact ? "w-full" : undefined} layout={compact ? "stacked" : "inline"}>
      <Button>Start a project</Button>
      <Button variant="text">Explore services</Button>
    </ActionGroup>
  );
}

function ServicesExample({ compact }: { compact: boolean }) {
  const id = useId();
  const { transitions } = useMotionPreference();
  const [section, animate] = useAnimate<HTMLDivElement>();

  return (
    <div className="grid gap-md">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <Typography as="h3" className="font-semibold" variant="inherit">
          Section · optional footer and actions
        </Typography>
        {!compact && (
          <Button
            disabled={!transitions}
            onClick={() => {
              if (!section.current) return;
              animate(
                section.current,
                { opacity: [0, 1], y: [12, 0] },
                { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
              );
            }}
            size="sm"
            variant="outline"
          >
            Replay section reveal
          </Button>
        )}
      </div>
      <div ref={section}>
        <Section
          aria-labelledby={id}
          footer={
            <SectionFooter
              actions={<ServiceLinks compact={compact} />}
              layout={compact ? "stacked" : "inline"}
              supportingText={invitation}
            />
          }
          header={<SectionHeading {...heading} id={id} />}
          layout={compact ? "compact" : "contained"}
        >
          <SectionContent>
            <CollectionGrid className="[&>*:last-child]:col-span-full" columns={compact ? 1 : 2}>
              {services.map(({ body, ...card }) => (
                <Card {...card} key={card.title} type="default">
                  <Typography as="p" className="text-sm" variant="inherit">
                    {body}
                  </Typography>
                </Card>
              ))}
            </CollectionGrid>
          </SectionContent>
        </Section>
      </div>
      <SectionHeader
        {...heading}
        actions={<ServiceLinks compact={compact} />}
        id={`${id}-actions`}
        layout={compact ? "compact" : "inline"}
      />
      <SectionFooter
        actions={<ServiceLinks compact={compact} />}
        layout={compact ? "stacked" : "inline"}
        links={
          <QuickLinks
            aria-label={compact ? "Compact related links" : "Wide related links"}
            className="rounded-lg border border-border bg-card p-sm lg:grid-cols-2"
            layout={compact ? "column" : "grid"}
          >
            {shortcuts.map(({ icon: Icon, ...shortcut }) => (
              <QuickLinkItem
                {...shortcut}
                href={`#${id}`}
                icon={<Icon />}
                indicator={<ArrowUpRight className="size-4" />}
                key={shortcut.title}
              />
            ))}
          </QuickLinks>
        }
        supportingText={invitation}
      />
    </div>
  );
}

function ResizeExample({
  label,
  orientation,
}: {
  label: string;
  orientation: ResizableOrientation;
}) {
  const panel = (text: string) => (
    <div className="grid h-full place-items-center px-1 text-center text-xs text-muted-foreground wrap-anywhere">
      {text}
    </div>
  );
  return (
    // The group sets `height: 100%` inline, so the size belongs on a wrapper.
    <div className={`w-full max-w-60 ${orientation === "vertical" ? "h-30" : "h-22"}`}>
      <Resizable
        className="rounded-lg border border-border bg-card"
        first={panel("Navigation")}
        handleLabel={label}
        orientation={orientation}
        second={panel("Preview")}
      />
    </div>
  );
}

function ScrollExample({ label }: { label: string }) {
  return (
    <ScrollArea className="h-28 w-full max-w-60" viewportLabel={label}>
      <ul className="m-0 grid gap-sm p-sm text-sm">
        {scrollRows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
    </ScrollArea>
  );
}

function PagePreview({ initialAppearance }: { initialAppearance: PreviewAppearance }) {
  const id = useId();
  const [device, setDevice] = useState<PreviewDevice>("phone");
  const [appearance, setAppearance] = useState(initialAppearance);
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [language, setLanguage] = useState("en");
  const phone = device === "phone";

  function changeTheme(value: ThemeMode) {
    setTheme(value);
    setAppearance(value === "system" ? initialAppearance : value);
  }

  return (
    <section
      aria-label={
        initialAppearance === "light" ? "Wide website preview" : "Compact website preview"
      }
      className="grid min-w-0 gap-md"
      id={id}
    >
      <Typography as="h3" className="font-semibold" variant="inherit">
        Preview · device and appearance
      </Typography>
      <PreviewToolbar
        appearance={appearance}
        className="max-w-[375px]"
        device={device}
        onAppearanceChange={changeTheme}
        onDeviceChange={setDevice}
      />
      <ThemeScope
        className={`grid min-w-0 gap-md ${phone ? "max-w-[375px]" : "w-full"}`}
        mode={appearance}
      >
        <Header
          actions={
            <>
              <Button className="px-s" size="sm" variant="outline">
                Sign in <ArrowUpRight aria-hidden="true" />
              </Button>
              <Button
                aria-label="Toggle preview appearance"
                className="hidden @min-[20rem]:inline-flex"
                onClick={() => changeTheme(appearance === "light" ? "dark" : "light")}
                size="icon-sm"
              >
                <Palette aria-hidden="true" />
              </Button>
            </>
          }
          className="@container"
          leading={
            <>
              {phone && (
                <Button aria-label="Menu" size="icon-sm" variant="ghost">
                  <Menu aria-hidden="true" />
                </Button>
              )}
              <Brand href={`#${id}`} />
            </>
          }
          viewport={phone ? "compact" : "desktop"}
        />
        <Footer
          brand={
            <div className="grid min-w-0 content-start gap-s">
              <Brand href={`#${id}`} />
              <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                Build something that feels like you, and manage it all in one place.
              </Typography>
            </div>
          }
          copyright="© 2026 MyDevStudio"
          navigation={
            <nav
              aria-label="Site footer"
              className="grid min-w-0 flex-1 grid-cols-2 gap-lg text-sm"
            >
              {footerGroups.map(({ label, links }) => (
                <div className="grid content-start gap-s" key={label}>
                  <Typography
                    as="h4"
                    className="text-xs font-semibold tracking-wide uppercase"
                    variant="inherit"
                  >
                    {label}
                  </Typography>
                  {links.map((link) => (
                    <a
                      className="text-muted-foreground hover:text-foreground"
                      href={`#${id}`}
                      key={link}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          }
          settings={
            <>
              <ThemeModeSwitch onValueChange={changeTheme} value={theme} />
              <LanguageSelector onValueChange={setLanguage} options={languages} value={language} />
            </>
          }
          viewport={phone ? "mobile" : "desktop"}
        />
      </ThemeScope>
    </section>
  );
}

export function ResponsiveLayoutReview() {
  return (
    <main className="grid gap-lg p-md">
      <Typography as="h1" className="text-2xl font-semibold" variant="inherit">
        Layout · responsive and motion review
      </Typography>
      <div className="grid items-start gap-lg min-[80rem]:grid-cols-[minmax(0,808px)_minmax(0,407px)]">
        {(["wide", "compact"] as const).map((layout) => {
          const compact = layout === "compact";
          return (
            <ThemeScope
              appearance={compact ? { animation: "none", transition: "none" } : undefined}
              className={`grid min-w-0 gap-lg rounded-2xl border border-border ${compact ? "max-w-[407px] p-md" : "max-w-[808px] p-lg"}`}
              key={layout}
              mode={compact ? "dark" : "light"}
            >
              <Typography as="h2" className="text-lg font-semibold" variant="inherit">
                {compact ? "Compact · 375px" : "Wide · 760px"}
              </Typography>
              <Section
                background={
                  <SectionBackground
                    className="size-full"
                    dots="fine"
                    gradient="platform"
                    mask="fixed-spotlight"
                    radius="2xl"
                  />
                }
                className="min-h-72 justify-start"
                layout={compact ? "compact" : "contained"}
              >
                <Typography as="h3" className="text-xl font-semibold" variant="inherit">
                  Build something worth sharing.
                </Typography>
                <Typography
                  as="p"
                  className="max-w-prose text-sm text-muted-foreground"
                  variant="inherit"
                >
                  Decorative layers fill the canvas while the foreground stays readable.
                </Typography>
                <Button className="w-fit" size="sm" variant="outline">
                  Start creating
                </Button>
              </Section>
              <ServicesExample compact={compact} />
              <div className="grid gap-sm">
                <Typography as="h3" className="font-semibold" variant="inherit">
                  Resizable and scroll viewport
                </Typography>
                <div className={`flex gap-md ${compact ? "flex-col" : "flex-wrap"}`}>
                  <ResizeExample
                    label={`Resize ${layout} navigation`}
                    orientation={compact ? "vertical" : "horizontal"}
                  />
                  <ScrollExample label={`Scroll ${layout} settings`} />
                </div>
              </div>
              <PagePreview initialAppearance={compact ? "dark" : "light"} />
            </ThemeScope>
          );
        })}
      </div>
    </main>
  );
}

function PatternScroll({ label }: { label: string }) {
  const root = useRef<HTMLDivElement>(null);
  return (
    <div className="grid gap-sm" ref={root}>
      <ScrollExample label={label} />
      <ScrollButton
        aria-label={`Return ${label} to top`}
        direction="up"
        onClick={() => {
          const viewport = root.current?.querySelector("[role=region]");
          if (viewport) viewport.scrollTop = 0;
        }}
      />
    </div>
  );
}

const patterns = [
  { label: "Platform · Light", mode: "light", theme: "platform" },
  { label: "Platform · Dark", mode: "dark", theme: "platform" },
  { brand: "copper", label: "Copper · Light", mode: "light" },
] as const;

export function LayoutSurfacePatterns() {
  return (
    <main className="grid gap-lg p-md">
      <Typography as="h1" className="text-2xl font-semibold" variant="inherit">
        Layout and surface patterns
      </Typography>
      <div className="flex flex-wrap items-start gap-md">
        {patterns.map(({ label, mode, ...colors }) => (
          <ThemeScope
            {...colors}
            className="grid w-full max-w-72 gap-md rounded-lg border border-border p-md"
            key={label}
            mode={mode}
          >
            <Typography as="h2" className="font-semibold" variant="inherit">
              {label}
            </Typography>
            <Separator className="opacity-70" />
            <AspectRatio>
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                16:9
              </div>
            </AspectRatio>
            <PatternScroll label={`${label} settings`} />
            <ResizeExample label={`Resize ${label} horizontally`} orientation="horizontal" />
            <ResizeExample label={`Resize ${label} vertically`} orientation="vertical" />
            <Collapsible defaultOpen>
              <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
              <CollapsibleContent>Manage additional page settings.</CollapsibleContent>
            </Collapsible>
            <Paper title="Workspace settings">
              <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                Manage your pages and preferences.
              </Typography>
            </Paper>
            <Background
              className="grid place-items-center p-md text-sm"
              radius="none"
              surface="muted"
            >
              Muted surface
            </Background>
            <Background
              className="grid place-items-center p-md text-sm"
              radius="none"
              surface="primary"
            >
              Primary surface
            </Background>
            <List density="compact">
              <ListItem>Add project details</ListItem>
              <ListItem>Review your changes</ListItem>
              <ListItem>Publish when ready</ListItem>
            </List>
          </ThemeScope>
        ))}
      </div>
    </main>
  );
}
