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
import { useMotionPreference } from "../../motion/useMotionPreference";
import { DropdownMenuItem, DropdownMenuSeparator } from "../../overlays/dropdown-menu";
import { ThemeScope, type ThemeScopeMode } from "../../theme/theme-scope";
import { Brand } from "../brand";
import { LanguageSwitch } from "../language-switch";
import { MenuItems } from "../menu-items";
import { MobileMenu } from "../mobile-menu";
import { NavDocuments } from "../nav-documents";
import { NavMain } from "../nav-main";
import { NavProjects } from "../nav-projects";
import { NavUser } from "../nav-user";
import { Navbar } from "../navbar";
import { ProfileMenu, ProfileMenuGroup } from "../profile-menu";
import { ProfileMenuItem } from "../profile-menu-item";
import { SectionNavigator } from "../section-navigator";
import { SectionNavigatorItem } from "../section-navigator-item";
import { SkipLink } from "../skip-link";
import { TeamSwitcher } from "../team-switcher";
import { ThemeModeSwitch } from "../theme-mode-switch";
import { Wordmark } from "../wordmark";
import { AppSidebar } from "./AppSidebar";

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

function AccountPanel({ compact = false }: { compact?: boolean }) {
  return (
    <ProfileMenu
      footer={
        <>
          <ProfileMenuGroup>
            <ProfileMenuItem href="#navigation-review-content" icon={<CreditCard />}>
              Plan and billing
            </ProfileMenuItem>
          </ProfileMenuGroup>
          <ProfileMenuGroup>
            <ProfileMenuItem icon={<LogOut />} state="destructive">
              Sign out
            </ProfileMenuItem>
          </ProfileMenuGroup>
        </>
      }
      handle="@adalovelace"
      initials="AL"
      name="Ada Lovelace"
      viewport={compact ? "mobile" : "desktop"}
    >
      <ProfileMenuGroup label="Workspace">
        {workspace.map(({ icon: Icon, label }) => (
          <ProfileMenuItem href="#navigation-review-content" icon={<Icon />} key={label}>
            {label}
          </ProfileMenuItem>
        ))}
      </ProfileMenuGroup>
      <ProfileMenuGroup label="Jobs">
        {(compact ? jobs.slice(0, 1) : jobs).map(({ icon: Icon, label }) => (
          <ProfileMenuItem href="#navigation-review-content" icon={<Icon />} key={label}>
            {label}
          </ProfileMenuItem>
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
      <h2 className="text-lg font-semibold">Profile menu presence</h2>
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
      <AppSidebar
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
        {!collapsed ? <NavProjects items={projectItems} more={more} /> : null}
      </AppSidebar>
    </div>
  );
}

function SidebarCollapse() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <section aria-label="Sidebar collapse" className="grid min-w-0 content-start gap-md">
      <h2 className="text-lg font-semibold">Sidebar collapse</h2>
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
  const Menu = documents ? NavDocuments : NavProjects;
  return (
    <section
      aria-label={documents ? "Document actions" : "Project actions"}
      className="grid min-w-0 content-start gap-md"
    >
      <h2 className="text-lg font-semibold">
        {documents ? "Document actions" : "Project actions"}
      </h2>
      <Menu items={items} more={more} />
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
      <h1 className="text-2xl font-semibold">Navigation interaction review</h1>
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
      <h1 className="text-2xl font-semibold">Responsive navigation surfaces</h1>
      <div className="grid gap-lg sm:grid-cols-2">
        {(["light", "dark"] as const).map((mode) => (
          <ThemeScope
            appearance={mode === "dark" ? { transition: "none" } : undefined}
            className="grid max-w-lg min-w-0 content-start gap-md rounded-xl border border-border p-md"
            key={mode}
            mode={mode}
          >
            <h2 className="text-lg font-semibold">
              {mode === "light" ? "Light · motion specimen" : "Dark · static appearance"}
            </h2>
            <div className="flex flex-wrap items-start gap-md">
              <div className="w-full max-w-72">
                <AccountPanel compact />
              </div>
              <PortfolioMenu label={`Open ${mode} mobile menu`} />
            </div>
            <div className="grid w-full max-w-72 gap-s">
              <p className="text-sm text-muted-foreground">Profile row · focus state</p>
              <ProfileMenuItem href="#navigation-review-content" icon={<Folders />} state="focus">
                My portfolio
              </ProfileMenuItem>
            </div>
          </ThemeScope>
        ))}
      </div>
    </main>
  );
}

export function NavigationDarkReview() {
  const [mode, setMode] = useState<ThemeScopeMode>("dark");

  return (
    <ThemeScope brand="platform" className="rounded-xl border border-border p-md" mode={mode}>
      <SkipLink href="#navigation-review-content" />
      <main className="grid gap-lg" id="navigation-review-content" tabIndex={-1}>
        <h1 className="text-2xl font-semibold">Dark mode navigation</h1>
        <div className="flex flex-wrap items-start gap-lg">
          <ReviewSidebar />
          <div className="grid min-w-0 flex-1 basis-72 gap-lg">
            <Navbar
              brand={<Wordmark initials="ST" />}
              mobileMenu={<PortfolioMenu />}
              viewport="mobile"
            />
            <div className="flex flex-wrap items-start gap-md">
              <LanguageSwitch />
              <div className="flex items-center gap-s">
                <SectionNavigator
                  className="[&>ul:empty]:hidden"
                  description="Explore selected work and case studies."
                  state="preview"
                  title="Projects"
                />
                <ul aria-label="Section markers" className="m-0 p-0">
                  {portfolioItems.slice(0, 5).map(({ label }) => (
                    <SectionNavigatorItem
                      aria-label={label}
                      className="min-h-6 justify-center bg-transparent px-1 focus-visible:ring-inset"
                      href="#navigation-review-content"
                      key={label}
                      state={label === "Projects" ? "active" : "default"}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-0.5 rounded-full ${label === "Projects" ? "w-6 bg-primary" : "w-2.5 bg-muted-foreground"}`}
                      />
                    </SectionNavigatorItem>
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
              <h2 className="inline-flex items-center gap-s font-semibold">
                <PanelsTopLeft aria-hidden="true" className="size-4" /> Documents
              </h2>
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
    </ThemeScope>
  );
}
