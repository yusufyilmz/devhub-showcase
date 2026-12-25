import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Briefcase,
  CalendarDays,
  ClipboardList,
  Command,
  CreditCard,
  FileText,
  Folders,
  LayoutGrid,
  LogOut,
  Map as MapIcon,
  MessagesSquare,
  PanelsTopLeft,
  Pencil,
  PieChart,
  Plus,
  Settings2,
  SquareDashed,
  X,
} from "lucide-react";

import { Button } from "../../actions/button";
import { NavigatorItem } from "../../effects/navigator";
import { Header } from "../../layout/header";
import { useMotionPreference } from "../../motion/useMotionPreference";
import { DropdownMenuItem, DropdownMenuSeparator } from "../../overlays/dropdown-menu";
import { MenuItem } from "../../overlays/menu-item";
import { ThemeModeSwitch } from "../../theme/controls";
import { type ThemeScopeMode, ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { Typography } from "../../typography/typography";
import { Brand, Wordmark } from "../brand";
import { LanguageSelector } from "../language-selector";
import { MobileMenu } from "../mobile-menu";
import { MenuItems } from "../navigation-menu";
import { ProfileMenu, ProfileMenuGroup } from "../profile-menu";
import { SkipLink } from "../skip-link";
import { NavMain } from "./NavMain";
import { NavUser } from "./NavUser";
import { Sidebar } from "./Sidebar";
import { SidebarNavigationList } from "./SidebarNavigationList";
import { TeamSwitcher } from "./TeamSwitcher";

const projectItems = [
  { href: "#navigation-review-content", icon: <SquareDashed />, name: "Design Engineering" },
  { href: "#navigation-review-content", icon: <PieChart />, name: "Sales & Marketing" },
  { href: "#navigation-review-content", icon: <MapIcon />, name: "Travel" },
];
const documentItems = ["Project brief", "Design notes", "Delivery plan"].map((name) => ({
  href: "#navigation-review-content",
  icon: <FileText />,
  name,
}));
const more = { href: "#navigation-review-content" };
const portfolioItems = [
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Education",
  "Testimonials",
].map((label) => ({
  href: "#navigation-review-content",
  label,
}));
const workspace = [
  { icon: Folders, label: "My portfolio" },
  { icon: Pencil, label: "Edit profile" },
  { icon: MessagesSquare, label: "Studio assistant" },
  { icon: CalendarDays, label: "My Calendar" },
  { icon: Folders, label: "Manage portfolios" },
  { icon: LayoutGrid, label: "Trello boards" },
];
const jobs = [
  { icon: Briefcase, label: "Job Hunter" },
  { icon: Bookmark, label: "Saved jobs" },
  { icon: ClipboardList, label: "Applications" },
  { icon: Settings2, label: "Job settings" },
];

function AccountPanel({ compact = false, label }: { compact?: boolean; label?: string }) {
  return (
    <ProfileMenu
      aria-label={label}
      footer={
        <>
          <ProfileMenuGroup>
            <MenuItem
              href="#navigation-review-content"
              icon={<CreditCard />}
              presentation="rounded"
            >
              Plan and billing
            </MenuItem>
          </ProfileMenuGroup>
          <ProfileMenuGroup>
            <MenuItem icon={<LogOut />} presentation="rounded" state="destructive">
              Sign out
            </MenuItem>
          </ProfileMenuGroup>
        </>
      }
      handle="@adalovelace"
      initials="AL"
      name="Ada Lovelace"
      presentation="panel"
      viewport={compact ? "mobile" : "desktop"}
    >
      <ProfileMenuGroup label="Workspace">
        {workspace.map(({ icon: Icon, label }) => (
          <MenuItem
            href="#navigation-review-content"
            icon={<Icon />}
            key={label}
            presentation="rounded"
          >
            {label}
          </MenuItem>
        ))}
      </ProfileMenuGroup>
      <ProfileMenuGroup label="Jobs">
        {(compact ? jobs.slice(0, 1) : jobs).map(({ icon: Icon, label }) => (
          <MenuItem
            href="#navigation-review-content"
            icon={<Icon />}
            key={label}
            presentation="rounded"
          >
            {label}
          </MenuItem>
        ))}
      </ProfileMenuGroup>
    </ProfileMenu>
  );
}

function AccountPresence() {
  const [visible, setVisible] = useState(true);
  const { transitions } = useMotionPreference();
  const entrance = { opacity: 0, y: transitions ? 4 : 0 };

  return (
    <section aria-label="Profile menu presence" className="grid min-w-0 content-start gap-md">
      <Typography as="h2" className="text-lg font-semibold" variant="inherit">
        Profile menu presence
      </Typography>
      <Button
        aria-expanded={visible}
        className="w-fit"
        onClick={() => setVisible((previous) => !previous)}
        size="sm"
        variant="outline"
      >
        {visible ? "Hide account menu" : "Show account menu"}
      </Button>
      <AnimatePresence initial={false}>
        {visible && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            exit={entrance}
            initial={entrance}
            transition={{ duration: transitions ? 0.15 : 0, ease: [0.4, 0, 0.2, 1] }}
          >
            <AccountPanel />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ReviewSidebar({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="h-[660px]">
      <Sidebar
        aria-label={collapsed ? "Workspace icon rail" : "Workspace navigation"}
        footer={<NavUser email="ada@example.com" initials="AL" name="Ada Lovelace" />}
        header={
          <TeamSwitcher
            logo={<LayoutGrid />}
            name="Signal Studio"
            plan="Enterprise"
            teams={[
              { active: true, logo: <LayoutGrid />, name: "Signal Studio", plan: "Enterprise" },
            ]}
          />
        }
        state={collapsed ? "icon" : "expanded"}
      >
        <NavMain
          aria-label={collapsed ? "Platform shortcuts" : "Platform"}
          items={[
            {
              icon: <Command />,
              items: [
                { active: true, href: "#navigation-review-content", title: "History" },
                { href: "#navigation-review-content", title: "Starred" },
                { href: "#navigation-review-content", title: "Settings" },
              ],
              title: "Playground",
            },
            { href: "#navigation-review-content", icon: <PanelsTopLeft />, title: "Models" },
            { href: "#navigation-review-content", icon: <BookOpen />, title: "Documentation" },
            { href: "#navigation-review-content", icon: <Settings2 />, title: "Settings" },
          ]}
          label="Platform"
        />
        {!collapsed ? (
          <SidebarNavigationList
            aria-label="Workspace projects"
            items={projectItems}
            label="Projects"
            more={more}
          />
        ) : null}
      </Sidebar>
    </div>
  );
}

function SidebarCollapse() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <section aria-label="Sidebar collapse" className="grid min-w-0 content-start gap-md">
      <Typography as="h2" className="text-lg font-semibold" variant="inherit">
        Sidebar collapse
      </Typography>
      <Button
        aria-expanded={!collapsed}
        className="w-fit"
        onClick={() => setCollapsed((state) => !state)}
        size="sm"
        variant="outline"
      >
        {collapsed ? "Expand sidebar" : "Collapse sidebar"}
      </Button>
      <ReviewSidebar collapsed={collapsed} />
    </section>
  );
}

function RowActions({ documents = false }: { documents?: boolean }) {
  const menu = (
    <>
      <DropdownMenuItem icon={<Folders />}>{documents ? "Open" : "View Project"}</DropdownMenuItem>
      <DropdownMenuItem icon={<ArrowUpRight />}>
        {documents ? "Share" : "Share Project"}
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem destructive icon={<X />}>
        {documents ? "Delete" : "Delete Project"}
      </DropdownMenuItem>
    </>
  );
  const items = (documents ? documentItems : projectItems).map((item) => ({ ...item, menu }));
  return (
    <section
      aria-label={documents ? "Document actions" : "Project actions"}
      className="grid min-w-0 content-start gap-md"
    >
      <Typography as="h2" className="text-lg font-semibold" variant="inherit">
        {documents ? "Document actions" : "Project actions"}
      </Typography>
      <SidebarNavigationList
        items={items}
        label={documents ? "Documents" : "Projects"}
        more={more}
      />
    </section>
  );
}

function PortfolioMenu({ label = "Open mobile menu" }: { label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <MobileMenu
      footer={
        <Button size="sm" variant="outline">
          Create CV <ArrowUpRight aria-hidden="true" />
        </Button>
      }
      label={label}
      onOpenChange={setOpen}
      open={open}
    >
      <MenuItems
        aria-label="Portfolio sections"
        className="[&_a]:justify-center"
        items={portfolioItems}
        layout="vertical"
      />
    </MobileMenu>
  );
}

export function NavigationInteractionReview() {
  return (
    <main className="grid gap-xl p-md" id="navigation-review-content" tabIndex={-1}>
      <Typography as="h1" className="text-2xl font-semibold" variant="inherit">
        Navigation interaction review
      </Typography>
      <div className="grid gap-xl sm:grid-cols-2 xl:grid-cols-4">
        <AccountPresence />
        <SidebarCollapse />
        <RowActions />
        <RowActions documents />
      </div>
    </main>
  );
}

export function NavigationResponsiveSurfaces() {
  return (
    <main className="grid gap-lg p-md" id="navigation-review-content" tabIndex={-1}>
      <Typography as="h1" className="text-2xl font-semibold" variant="inherit">
        Responsive navigation surfaces
      </Typography>
      <div className="grid gap-lg sm:grid-cols-2">
        {(["light", "dark"] as const).map((mode) => (
          <ThemeScopeProvider
            appearance={mode === "dark" ? { transition: "none" } : undefined}
            className="grid max-w-lg min-w-0 content-start gap-md rounded-xl border border-border p-md"
            key={mode}
            mode={mode}
          >
            <Typography as="h2" className="text-lg font-semibold" variant="inherit">
              {mode === "light" ? "Light · motion specimen" : "Dark · static appearance"}
            </Typography>
            <div className="flex flex-wrap items-start gap-md">
              <div className="w-full max-w-72">
                <AccountPanel compact label={`${mode} profile menu`} />
              </div>
              <PortfolioMenu label={`Open ${mode} mobile menu`} />
            </div>
            <div className="grid w-full max-w-72 gap-s">
              <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                Profile row · focus state
              </Typography>
              <MenuItem
                href="#navigation-review-content"
                icon={<Folders />}
                presentation="rounded"
                state="focus"
              >
                My portfolio
              </MenuItem>
            </div>
          </ThemeScopeProvider>
        ))}
      </div>
    </main>
  );
}

export function NavigationDarkReview() {
  const [mode, setMode] = useState<ThemeScopeMode>("dark");

  return (
    <ThemeScopeProvider
      className="rounded-xl border border-border p-md"
      mode={mode}
      theme="platform"
    >
      <SkipLink href="#navigation-review-content" />
      <main className="grid gap-lg" id="navigation-review-content" tabIndex={-1}>
        <Typography as="h1" className="text-2xl font-semibold" variant="inherit">
          Dark mode navigation
        </Typography>
        <div className="flex flex-wrap items-start gap-lg">
          <ReviewSidebar />
          <div className="grid min-w-0 flex-1 basis-72 gap-lg">
            <Header
              actions={<PortfolioMenu />}
              className="min-h-[68px] w-full gap-md px-md"
              context="portfolio"
              leading={<Wordmark initials="ST" />}
              viewport="mobile"
            />
            <div className="flex flex-wrap items-start gap-md">
              <LanguageSelector
                options={[
                  { code: "EN", label: "English", value: "en" },
                  { code: "TR", label: "Türkçe", value: "tr" },
                ]}
                presentation="compact"
              />
              <div className="flex items-center gap-s">
                <ul aria-label="Section markers" className="m-0 p-0">
                  {portfolioItems.slice(0, 5).map(({ label }) => (
                    <NavigatorItem
                      aria-label={label}
                      className="min-h-6 justify-center bg-transparent px-xs focus-visible:ring-inset"
                      href="#navigation-review-content"
                      key={label}
                      state={label === "Projects" ? "active" : "default"}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-0.5 rounded-full ${label === "Projects" ? "w-6 bg-primary" : "w-2.5 bg-muted-foreground"}`}
                      />
                    </NavigatorItem>
                  ))}
                </ul>
              </div>
              <ThemeModeSwitch
                onValueChange={(value) => setMode(value === "light" ? "light" : "dark")}
                value={mode}
              />
            </div>
            <section
              aria-label="Documents toolbar"
              className="flex flex-wrap items-center justify-between gap-md border-y border-border py-md"
            >
              <Typography
                as="h2"
                className="inline-flex items-center gap-s font-semibold"
                variant="inherit"
              >
                <PanelsTopLeft aria-hidden="true" className="size-4" /> Documents
              </Typography>
              <div className="flex flex-wrap gap-s">
                <Button size="sm" variant="outline">
                  Filter
                </Button>
                <Button size="sm">
                  <Plus aria-hidden="true" />
                  New document
                </Button>
              </div>
            </section>
            <div className="flex flex-wrap items-center gap-md">
              <Brand href="#navigation-review-content" />
              <Wordmark initials="AL" />
              <Brand href="#navigation-review-content" kind="mark" />
            </div>
          </div>
          <ReviewSidebar collapsed />
        </div>
      </main>
    </ThemeScopeProvider>
  );
}
