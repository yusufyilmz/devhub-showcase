import { randomUUID } from "node:crypto";

import type { APIRequestContext, Page } from "@playwright/test";

import { mockAssistantActions } from "../support/assistant-actions";
import {
  expect,
  fixtureServerUrl,
  fixtureToken,
  type SeededOwner,
  signInAs,
  test,
} from "../support/fixture-owners";
import { saveFaqDesign } from "../support/pageforge-design";

test("guest can resize, hide, restore and chat without a workspace", async ({ page }) => {
  await page.goto("/");
  const launcher = page.getByRole("link", { name: "Open Studio assistant" });
  await expect(launcher).toHaveAttribute("href", "/?chat=preview");
  await expect(launcher).toHaveCSS("width", "60px");
  await expect(launcher).toHaveCSS("height", "60px");
  await page.getByRole("button", { exact: true, name: "Zoom in" }).click();
  await expect(launcher).toHaveCSS("width", "76px");
  await page.getByRole("button", { name: "Appearance controls" }).click();
  await page.getByRole("button", { exact: true, name: "Theme settings" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Search appearance").fill("companion");
  await expect(dialog.getByText("76 px", { exact: true })).toBeVisible();
  await dialog.getByRole("button", { name: "Hide companion" }).click();
  await expect(page.locator('[data-placement="floating"][data-agent="studio"]')).toHaveCount(0);
  await dialog.getByRole("button", { name: "Show companion" }).click();
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(launcher).toHaveCSS("width", "76px");
  await launcher.click();
  await expect(page.getByText(/Public preview/)).toBeVisible();
  await page.getByRole("textbox").fill("Where can I change colors?");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText(/Open appearance in/)).toBeVisible();
});

test("a member can review their own job alert and open Studio chat", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("chat");
  await page.goto("/studio");
  await expect(page.locator('[data-placement="floating"][data-agent="studio"]')).toHaveCount(1);
  await expect(page.locator('[data-slot="agent-companion-launcher"]')).toHaveCSS("width", "60px");
  await expect(page.getByText("You have new job matches.")).toBeVisible();
  await page.getByLabel("Dismiss notification").click();
  await page.reload();
  await page.getByRole("button", { name: "Open feature guide" }).click();
  await expect(page.getByRole("link", { name: "Review matches" })).toHaveAttribute(
    "href",
    "/studio/jobs",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.locator('[data-slot="agent-companion-launcher"]').click();
  await expect(page).toHaveURL(/studio\/chat/);
  await expect(page.getByRole("button", { name: "Edit with the assistant" })).toBeVisible();
  await expect(page.locator('[data-placement="floating"][data-agent="studio"]')).toHaveCount(0);
});

test("a Pro owner reviews, cancels and then confirms an account setting", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("chat");
  await page.goto("/studio/chat");
  await page.getByRole("button", { name: "Edit with the assistant" }).click();
  const send = async () => {
    await page.getByRole("textbox", { name: "Your message" }).fill("Switch to light theme");
    await page.getByRole("button", { exact: true, name: "Send message" }).click();
    await expect(page.getByText("Studio · Switch to light theme", { exact: true })).toBeVisible();
  };
  await send();
  await page.getByRole("button", { exact: true, name: "Cancel" }).click();
  await expect(page.getByRole("button", { name: "Apply change" })).toHaveCount(0);
  await send();
  await page.getByRole("button", { name: "Apply change" }).click();
  await expect(page.getByText(/Changes saved.*Switch to light theme/)).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await page.reload();
  await expect(page.getByRole("button", { name: "Edit with the assistant" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
});

async function createChatSite(request: APIRequestContext, owner: SeededOwner) {
  const handle = `chat-${randomUUID().slice(0, 8)}`;
  const headers = {
    authorization: `Bearer ${fixtureToken(owner, Math.floor(Date.now() / 1000) + 3600)}`,
  };
  const base = `${fixtureServerUrl}/rest/v1`;
  const first = await request.post(`${base}/rpc/pageforge_allocate`, {
    data: {
      input: {
        settings: {
          homePageId: null,
          navigation: [],
          schemaVersion: 1,
          theme: "system",
          title: "Studio demo",
        },
        slug: "home",
        title: "Home",
      },
      operation: "first-page",
      request_id: randomUUID(),
    },
    headers,
  });
  expect(first.ok()).toBe(true);
  const pages = async () =>
    (await request.get(`${base}/site_pages?owner_id=eq.${owner.ownerId}`, { headers })).json();
  const site = (await pages())[0].site_id;
  const claim = await request.patch(`${base}/sites?id=eq.${site}&owner_id=eq.${owner.ownerId}`, {
    data: { handle },
    headers,
  });
  expect(claim.ok()).toBe(true);
  return { handle, pages, site };
}

test("a saved design invalidates the old ticket and receives newly reviewed edits", async ({
  page,
  context,
  seedOwner,
  request,
}) => {
  const { handle, pages, site } = await createChatSite(request, await seedOwner("chat"));
  const [home] = await pages();
  await page.goto("/studio/chat");
  const command = `Add section ${handle}/home titled Intro`;
  const send = page.getByRole("button", { exact: true, name: "Send message" });
  await page.getByRole("textbox", { name: "Your message" }).fill(command);
  await send.click();
  const apply = page.getByRole("button", { name: "Apply change" });
  await expect(apply).toBeVisible();

  const builder = await context.newPage();
  const path = `/studio/sites/${site}/pages/${home.id}`;
  await builder.goto(path);
  await saveFaqDesign(builder);

  await apply.click();
  await expect(apply).toHaveCount(0);
  await expect(page.getByText(/Send the command again to review/)).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Your message" })).toHaveValue(command);
  await send.click();
  await expect(page.getByText(/Intro.*at the end of the page/)).toBeVisible();
  await apply.click();
  await expect(page.getByRole("log", { name: "Conversation" })).toContainText("Changes saved.");
  expect(await pages()).toEqual([home]);
  await builder.goto(`${path}/preview`);
  await expect(builder.getByText("Can we book a private room?")).toBeVisible();
  await expect(builder.getByRole("heading", { name: "Intro" })).toHaveCount(1);
});

test("a Pro owner manages a private page and its sections through reviewed changes", async ({
  page,
  seedOwner,
  request,
}) => {
  const { handle, pages } = await createChatSite(request, await seedOwner("chat"));
  await page.goto("/studio/chat");
  const change = async (command: string, preview: string, destructive = false) => {
    await page.getByRole("textbox", { name: "Your message" }).fill(command);
    await page.getByRole("button", { exact: true, name: "Send message" }).click();
    await expect(
      page.getByText(`Studio demo · ${handle}/work · ${preview}`, { exact: true }),
    ).toBeVisible();
    await page
      .getByRole("button", { exact: true, name: destructive ? "Confirm deletion" : "Apply change" })
      .click();
    await expect(page.getByRole("log", { name: "Conversation" })).toContainText(
      `Changes saved. Studio demo · ${handle}/work · ${preview}`,
    );
  };
  await change(`Add page ${handle}/work titled Work`, "Create private page “Work”");
  await change(`Rename page ${handle}/work to Projects`, "Rename “Work” to “Projects”");
  await change(
    `Add section ${handle}/work titled Intro`,
    "Add text section “Intro” at the end of Main",
  );
  await change(
    `Update section ${handle}/work #1 to About`,
    "Change section #1 heading “Intro” to “About”",
  );
  expect((await pages())[1].site_sections[0].document.heading).toBe("About");
  await change(`Delete section ${handle}/work #1`, "Remove section #1 “About”", true);
  expect((await pages())[1].site_sections).toHaveLength(0);
  await change(`Delete page ${handle}/work`, "Archive “Projects”", true);
  expect(await pages()).toHaveLength(1);
});

test("reviewed companion color, size and dock survive navigation and account changes", async ({
  page,
  seedOwner,
  context,
}) => {
  const first = await seedOwner("chat");
  // The initial dock can be rendered from the server seed. Wait for the
  // account refresh before switching cookies or removing the fixture owner.
  const loadStudio = async (reload = false) => {
    const refreshed = page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname === "/studio" &&
        !!response.request().headers()["next-action"],
    );
    if (reload) await page.reload();
    else await page.goto("/studio");
    expect((await refreshed).ok()).toBe(true);
  };
  const checkDock = async (side: string, width: string, color: string) => {
    await expect(page.locator("html")).toHaveAttribute("data-companion", color);
    await expect(page.locator('[data-placement="floating"][data-agent="studio"]')).toHaveAttribute(
      "data-side",
      side,
    );
    await expect(page.locator('[data-slot="agent-companion-launcher"]')).toHaveCSS("width", width);
  };
  const configure = async (commands: string[]) => {
    await page.goto("/studio/chat");
    for (const command of commands) {
      await page.getByRole("textbox", { name: "Your message" }).fill(command);
      await page.getByRole("button", { exact: true, name: "Send message" }).click();
      await page.getByRole("button", { name: "Apply change" }).click();
      await expect(page.getByRole("log", { name: "Conversation" })).toContainText(
        `Changes saved. Studio · ${command}`,
      );
    }
    await loadStudio();
  };
  await configure(["Set companion color pink", "Move companion left", "Resize companion 100"]);
  await checkDock("left", "100px", "pink");
  await loadStudio(true);
  await checkDock("left", "100px", "pink");
  await seedOwner("chat");
  await configure(["Set companion color indigo", "Move companion right", "Resize companion 84"]);
  await checkDock("right", "84px", "indigo");
  await signInAs(context, first);
  await loadStudio(true);
  await checkDock("left", "100px", "pink");
});

async function saveActivity(page: Page, name: string) {
  const saved = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/account-preferences") &&
      response.request().method() === "PATCH" &&
      !!response.request().postDataJSON().preferences["activity:studio"],
  );
  await page.getByRole("button", { name }).click();
  expect((await saved).ok()).toBe(true);
}

test("snooze and dismissal follow the same member between isolated browsers", async ({
  page,
  browser,
  seedOwner,
}) => {
  const owner = await seedOwner("chat");
  await page.goto("/studio");
  const alert = "You have new job matches.";
  await expect(page.getByText(alert)).toBeVisible();
  await page.getByRole("button", { name: "Open feature guide" }).click();
  await saveActivity(page, "Snooze for one hour");
  const second = await browser.newContext();
  try {
    await signInAs(second, owner);
    const other = await second.newPage();
    await other.goto(page.url());
    await other.getByRole("button", { name: "Open feature guide" }).click();
    await expect(other.getByRole("link", { name: "Review matches" })).toBeVisible();
    await saveActivity(other, "Resume notifications");
    await other.keyboard.press("Escape");
    await expect(other.getByText(alert)).toBeVisible();
    await saveActivity(other, "Dismiss notification");
  } finally {
    await second.close();
  }
  await page.bringToFront();
  await page.reload();
  await page.getByRole("button", { name: "Open feature guide" }).click();
  await expect(page.getByRole("button", { name: "Snooze for one hour" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Review matches" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator('[data-slot="agent-companion-dot"]')).toHaveCount(0);
  await expect(page.getByText(alert)).toHaveCount(0);
});

test("dismissal stays with the signed-in member when accounts change", async ({
  page,
  seedOwner,
  context,
}) => {
  const first = await seedOwner("chat");
  await page.goto("/studio");
  await page.getByLabel("Dismiss notification").click();
  await seedOwner("chat");
  await page.reload();
  await expect(page.getByText("You have new job matches.")).toBeVisible();
  await signInAs(context, first);
  await page.reload();
  await page.getByRole("button", { name: "Open feature guide" }).click();
  await expect(page.getByRole("link", { name: "Review matches" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByText("You have new job matches.")).toHaveCount(0);
});

test("Free chat explains the reset and limits, blocks changes and counts only valid questions", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("ai");
  const questions: string[] = [];
  const assistant = await mockAssistantActions(
    page,
    () => {
      throw new Error("Free chat cannot edit");
    },
    {
      answer: (message) => {
        questions.push(message);
        return "Open the feature guide.";
      },
      remaining: 2,
    },
  );
  await page.goto("/studio/chat");
  await expect(page.getByText(/2 questions left today.*00:00 UTC/)).toBeVisible();
  const ask = async (value: string) => {
    await page.getByRole("textbox", { name: "Your message" }).fill(value);
    await page.getByRole("button", { exact: true, name: "Send message" }).click();
  };
  await ask("Delete page alex/work");
  await expect(page.getByText(/Workspace changes require Studio Pro/)).toBeVisible();
  await ask("word ".repeat(81));
  await expect(page.getByText(/Keep your question within 80 words/)).toBeVisible();
  await ask("Where are my sites?");
  await expect(page.getByText(/1 question left today/)).toBeVisible();
  await ask("How do I preview a page?");
  await expect(page.getByText(/0 questions left today/)).toBeVisible();
  await ask("How do I change colors?");
  await expect(page.getByText(/Daily limit reached/)).toBeVisible();
  expect(questions).toEqual(["Where are my sites?", "How do I preview a page?"]);
  expect(assistant.saves).toBe(0);
});
