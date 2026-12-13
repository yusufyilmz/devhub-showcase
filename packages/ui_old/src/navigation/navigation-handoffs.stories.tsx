import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../core/pagination";
import { SearchField } from "../forms/text-field";
import { ThemeModeSwitch } from "../theme/theme-mode-switch/ThemeModeSwitch";
import { Wordmark } from "./brand";
import { LanguageSelector } from "./language-switch";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu";
import { SkipLink } from "./skip-link/SkipLink";

const meta = { title: "UI Old/Navigation/Navigation Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const PageLinks: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
    await expect(canvas.getByRole("link", { name: "Go to next page" })).toHaveAttribute(
      "href",
      "#page-3",
    );
  },
  render: () => (
    <Pagination className="w-[480px] max-w-full">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#page-1" />
        </PaginationItem>
        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink href={`#page-${page}`} isActive={page === 2}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#page-3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};

export const Search: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("textbox", { name: "Search" });
    await expect(field).toHaveValue("Design system");
    await userEvent.clear(field);
    await userEvent.type(field, "Planning");
    await expect(field).toHaveValue("Planning");
  },
  render: () => (
    <SearchField
      className="w-[310px] max-w-full"
      defaultValue="Design system"
      label="Search"
      showClearButton={false}
    />
  ),
};

function LanguageExample() {
  const [language, setLanguage] = useState("en");
  return (
    <LanguageSelector
      label="Language"
      onValueChange={setLanguage}
      options={[
        { label: "English", value: "en" },
        { label: "Türkçe", value: "tr" },
      ]}
      value={language}
    />
  );
}

export const LanguageChoice: Story = {
  play: async ({ canvas, userEvent }) => {
    const language = canvas.getByRole("combobox", { name: "Language" });
    await userEvent.tab();
    await expect(language).toHaveFocus();
    await userEvent.keyboard("{Enter}{ArrowDown}{Enter}");
    await expect(language).toHaveTextContent("Türkçe");
  },
  render: () => <LanguageExample />,
};

export const Appearance: Story = {
  play: async ({ canvas, userEvent }) => {
    const dark = canvas.getByRole("button", { name: "Dark theme" });
    await userEvent.click(dark);
    await expect(dark).toHaveAttribute("aria-pressed", "true");
  },
  render: () => <ThemeModeSwitch defaultValue="light" />,
};

export const SkipNavigation: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Skip to content" })).toHaveFocus();
  },
  render: () => (
    <>
      <SkipLink href="#approved-content">Skip to content</SkipLink>
      <a href="#navigation">Navigation example</a>
      <main id="approved-content" tabIndex={-1}>
        Main content
      </main>
    </>
  ),
};

export const OwnerWordmark: Story = {
  render: () => (
    <>
      <Wordmark href="#home" name="Alex Rivera" />
      <Wordmark href="#home" name="Alex Rivera" size="lg" />
    </>
  ),
};

export const MenuClosed: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Explore" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await expect(canvas.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "#docs");
  },
  render: () => (
    <NavigationMenu aria-label="General">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#overview">Overview</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#docs">Docs</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#projects">Projects</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
