import { urls } from "@internal/config/urls";

import { openEditor, selectEditorSection, showEditorPreview } from "../support/editor";
import { expect, test } from "../support/fixture-owners";

test("editor workspace keeps draft editing, preview and publication separate", async ({
  page,
  context,
  seedOwner,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  const { username } = await seedOwner("workspace");
  const endpoint = urls.studio.profile();
  let saves = 0;
  page.on("request", (request) => {
    if (request.method() === "PUT" && request.url().endsWith(endpoint)) saves++;
  });
  await page.goto(`/${username}/edit`);
  await expect(
    page.getByRole("heading", { exact: true, name: "Edit your portfolio" }),
  ).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { exact: true, name: mobile ? "Mobile · 375px" : "Desktop · 1280px" }),
  ).toHaveAttribute("aria-pressed", "true");
  const assistant = page.getByLabel("Open Studio assistant", { exact: true });
  await expect(assistant).toBeVisible();
  const workspace = page.locator(".editor-workspace-main");
  const sidebar = page.getByRole("navigation", { name: "Editor sections" });
  if (!mobile) {
    const sidebarBounds = await sidebar.boundingBox();
    const headingBounds = await page
      .getByRole("heading", { exact: true, name: "Edit your portfolio" })
      .boundingBox();
    expect(sidebarBounds?.x).toBe(0);
    expect(sidebarBounds?.y ?? Number.POSITIVE_INFINITY).toBeLessThan(headingBounds?.y ?? 0);
    const column = page.locator("[data-slot='sidebar-container']");
    await page.getByRole("button", { name: "Collapse sidebar" }).click();
    await expect(column).toHaveCSS("width", "64px");
    await expect(page.locator("[data-slot='sidebar']")).toHaveAttribute("data-collapsible", "icon");
    const publishing = sidebar.getByRole("button", { exact: true, name: "Publishing" });
    await expect(publishing.locator("svg.lucide-send")).toHaveCount(1);
    await publishing.click();
    await expect(workspace.getByRole("region", { name: "Edit Publishing" })).toBeInViewport();
    await page.getByRole("button", { name: "Expand sidebar" }).click();
    await expect(column).toHaveCSS("width", "232px");
    await selectEditorSection(page, "Profile");
  } else {
    await openEditor(page);
  }
  await expect(workspace.getByRole("region", { name: "Edit Profile" })).toBeVisible();
  await expect(assistant).toBeInViewport();
  await assistant.click({ trial: true });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toBeVisible();
  await expect(page.getByLabel("Username", { exact: true })).toHaveCount(0);
  const title = page.getByRole("textbox", { exact: true, name: "Professional title" });
  await title.fill("Unsaved editor workspace title");
  await selectEditorSection(page, "Experience");
  const entry = page.locator(".editor-collection-toggle").first();
  await entry.click();
  await expect(entry).toHaveAttribute("aria-expanded", "true");
  await selectEditorSection(page, "Profile");
  await expect(title).toHaveValue("Unsaved editor workspace title");
  await page.getByRole("button", { name: "Done editing" }).click();
  await expect(workspace.getByRole("region", { name: "Edit Profile" })).toHaveCount(0);
  await expect(page.getByRole("button", { exact: true, name: "Edit" })).toBeFocused();
  const frame = page.frameLocator('iframe[title="Private draft preview"]');
  await expect(frame.getByText("Unsaved editor workspace title", { exact: true })).toBeVisible();
  await page.getByRole("button", { exact: true, name: "CV" }).click();
  await expect(page.getByRole("article", { name: "CV content preview" })).toContainText(
    "Unsaved editor workspace title",
  );
  await expect(page.getByRole("article", { name: "CV content preview" })).not.toContainText(
    "Confidential project",
  );
  await expect(page.getByRole("link", { name: "Download saved PDF" })).toBeVisible();
  expect(saves).toBe(0);
  await page.getByRole("button", { exact: true, name: "Review & publish" }).click();
  await expect(workspace.getByRole("region", { name: "Edit Publishing" })).toBeVisible();
  await expect(page.getByLabel("Username", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("button", { exact: true, name: "Review publication" }),
  ).toBeDisabled();
  await expect(
    page.getByText("Save your draft before reviewing publication.", { exact: true }),
  ).toBeVisible();
  let failSave = true;
  await page.route(`**${endpoint}`, (route) => {
    if (route.request().method() === "PUT" && failSave) {
      failSave = false;
      return route.fulfill({ json: { error: "Temporary workspace save failure" }, status: 503 });
    }
    return route.continue();
  });
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Temporary workspace save failure",
  );
  await selectEditorSection(page, "Profile");
  await expect(title).toHaveValue("Unsaved editor workspace title");
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.reload();
  await openEditor(page);
  await expect(title).toHaveValue("Unsaved editor workspace title");
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
    .toBe(true);
  await title.fill("Existing unsaved edit");
  const savesBeforeStartingOver = saves;
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Start from scratch" }).click();
  await expect(page.getByRole("dialog", { name: "Choose your work type" })).toBeVisible();
  await page.getByRole("button", { name: "Continue to CV import" }).click();
  await page.getByRole("button", { name: "Skip for now" }).click();
  await expect(title).toHaveValue("");
  await page.getByRole("button", { name: "Close" }).click();
  await expect(title).toHaveValue("Existing unsaved edit");
  expect(saves).toBe(savesBeforeStartingOver);
  await title.fill("Unsaved editor workspace title");
  await showEditorPreview(page);
  expect((await page.request.get(`/${username}`)).status()).toBe(404);
  await context.clearCookies();
  expect((await page.request.get(endpoint)).status()).toBe(403);
});

test("editor panels fit the viewport and keep the profile menu available", async ({
  page,
  seedOwner,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  const { username } = await seedOwner("workspace");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-accent", "cyan");
  if (mobile) {
    await page.getByRole("button", { name: "Profile menu" }).click();
    await page.getByRole("menuitem", { name: "Edit profile" }).click();
  } else {
    await page.getByRole("link", { name: "My studio" }).click();
  }
  await expect(page).toHaveURL(`/${username}/edit`);
  await expect(page.getByRole("navigation", { name: "Footer navigation" })).toHaveCount(0);
  const initialMode = await root.getAttribute("data-mode");
  const mode = initialMode === "dark" ? "light" : "dark";
  const appearance = page.getByRole("button", { name: "Appearance controls" });
  await appearance.hover();
  const switchTheme = page.getByRole("button", { name: `Switch to ${mode} theme` });
  await expect(switchTheme).toBeInViewport();
  await switchTheme.click();
  await expect(root).toHaveAttribute("data-mode", mode);
  await page.reload();
  await expect(root).toHaveAttribute("data-mode", mode);
  await expect(root).toHaveAttribute("data-accent", "cyan");
  const profile = page.getByRole("button", { name: "Profile menu" });
  const avatar = profile.locator('[data-slot="avatar"]');
  await expect
    .poll(() =>
      avatar.evaluate((element) => {
        const style = getComputedStyle(element);
        const parent = element.closest("button");
        return parent && style.color !== getComputedStyle(parent).backgroundColor;
      }),
    )
    .toBe(true);
  await profile.click();
  await expect(page.getByRole("menu").getByText("My profile")).toBeVisible();
  await expect(page.getByRole("menuitem", { name: "Job Hunter" })).toBeVisible();
  await page.keyboard.press("Escape");
  await appearance.click();
  await expect(appearance).toHaveAttribute("aria-expanded", "true");
  const settings = page.getByRole("button", { exact: true, name: "Theme settings" });
  await settings.click();
  const settingsDialog = page.getByRole("dialog", { name: "Make yourself at home" });
  await expect(settingsDialog).toBeInViewport({ ratio: 1 });
  // Check the text action at the bottom of the dialog, separate from the toolbar icon.
  const reset = settingsDialog
    .getByRole("button", { name: "Reset appearance" })
    .filter({ hasText: "Reset appearance" });
  await expect(reset).toBeVisible();
  await reset.click({ trial: true });
  await page.keyboard.press("Escape");
  await expect(settingsDialog).toBeHidden();
  await expect(settings).toBeFocused();
  const preview = page.getByTitle("Private draft preview").locator("..");
  await expect(preview).toBeVisible();
  await page.getByRole("button", { name: "Desktop · 1280px" }).click();
  await expect
    .poll(() => preview.evaluate((node) => node.scrollWidth - node.clientWidth))
    .toBeLessThanOrEqual(1);
  await openEditor(page);

  for (const tab of [
    "Experience",
    "Projects",
    "Education",
    "Skills",
    "Languages",
    "Custom sections",
    "Section order",
    "Sections",
    "Section display",
    "Templates",
    "PDF",
    "CV versions",
    "AI profile",
    "AI assistant",
    "Language settings",
    "Field visibility",
    "Publishing",
  ]) {
    await selectEditorSection(page, tab);
    const pane = page.getByRole("region", { exact: true, name: `Edit ${tab}` });
    await expect(pane).toBeVisible();
    await expect
      .poll(() => pane.evaluate((node) => node.scrollWidth - node.clientWidth))
      .toBeLessThanOrEqual(1);
    if (tab === "Language settings") {
      await expect(
        pane.getByRole("combobox", { exact: true, name: "Portfolio language" }),
      ).toBeVisible();
      await expect(pane.getByRole("combobox", { exact: true, name: "CV language" })).toBeVisible();
    }
    if (tab === "Field visibility") {
      await expect(pane.getByRole("group", { name: "Website contact details" })).toBeVisible();
    }
    if (tab === "PDF") {
      const layout = pane.getByRole("combobox", { exact: true, name: "CV layout" });
      await expect(layout).toBeVisible();
      await expect
        .poll(() =>
          layout.evaluate((node) => {
            const select = node.getBoundingClientRect();
            const icon = node.querySelector("svg")?.getBoundingClientRect();
            return Boolean(
              icon && icon.left > select.left + select.width / 2 && icon.right < select.right,
            );
          }),
        )
        .toBe(true);
      await expect
        .poll(() =>
          layout.evaluate((node) => {
            const style = getComputedStyle(node);
            return (
              node.clientHeight -
              Number.parseFloat(style.paddingTop) -
              Number.parseFloat(style.paddingBottom)
            );
          }),
        )
        .toBeGreaterThanOrEqual(20);
    }
  }
});
