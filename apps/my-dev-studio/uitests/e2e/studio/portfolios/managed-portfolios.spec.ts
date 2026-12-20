import { openEditor, selectEditorSection, showEditorPreview } from "../../support/editor";
import { expect, signInAs, test } from "../../support/fixture-owners";
import { confirmPublication } from "../../support/publication";

test("signed out visitors cannot open management pages or private PDFs", async ({ page }) => {
  expect((await page.goto("/studio/portfolios"))?.status()).toBe(404);
  const pdf = await page.request.get(
    "/studio/portfolios/99999999-9999-4999-8999-999999999999/cv.pdf",
  );
  expect(pdf.status()).toBe(403);
});
test("an administrator creates, edits, publishes, hides and transfers an imported portfolio", async ({
  page,
  context,
  seedOwner,
}) => {
  const manager = await seedOwner("manager");
  const recipient = await seedOwner("recipient", { signIn: false });
  // Usernames are global, so derive them from this test's own account.
  const n = manager.ownerId.slice(0, 8);
  await page.goto("/studio/portfolios");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Manage portfolios");
  const launch = page.getByRole("button", { name: "Create a portfolio" });
  await launch.click();
  const dialog = page.getByRole("dialog", { name: "New managed portfolio" });
  await dialog.getByRole("searchbox", { name: "Find a section" }).fill("FAQ");
  await dialog.getByRole("button", { exact: true, name: "FAQ" }).click();
  await expect(dialog.getByRole("region", { name: "FAQ section example" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(launch).toBeFocused();
  await launch.click();
  await page.getByLabel("Import portfolio JSON").setInputFiles({
    buffer: Buffer.from(
      JSON.stringify({
        profile: {
          about: ["Work and visual stories."],
          appearance: {
            accent: "violet",
            defaultTheme: "dark",
            theme: "bloom",
          },
          cvUrl: "/cv.pdf",
          education: [],
          email: "pending@example.com",
          experiences: [],
          github: "",
          languages: [],
          linkedin: "",
          location: "Not specified",
          name: "Creative Import",
          phone: "",
          portfolioType: "designer",
          projects: [],
          skills: { Creative: ["Illustration"] },
          summary: "An imported creative portfolio.",
          templateChosen: true,
          title: "Visual designer",
          website: "",
        },
        username: `managed-import-${n}`,
      }),
    ),
    mimeType: "application/json",
    name: "portfolio.json",
  });
  await expect(page.getByLabel("Name", { exact: true })).toHaveValue("Creative Import");
  const layout = dialog.getByRole("combobox", { name: "Portfolio layout" });
  await expect(layout).toHaveText("Designer");
  await layout.click();
  await page.getByRole("option", { name: "Minimal" }).click();
  await expect(layout).toHaveText("Minimal");
  await layout.click();
  await page.getByRole("option", { name: "Designer" }).click();
  await page.getByRole("button", { name: "Create private portfolio" }).click();
  await expect(page).toHaveURL(/\/studio\/portfolios\/[a-f0-9-]+$/);
  const editorUrl = page.url();
  await openEditor(page);
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Creative Import",
  );
  await selectEditorSection(page, "Publishing");
  await expect(page.getByText("Your saved draft is private until you publish it.")).toBeVisible();
  const privatePdf = await page.request.get(`${editorUrl}/cv.pdf`);
  expect(privatePdf.status()).toBe(200);
  expect((await privatePdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await selectEditorSection(page, "Profile");
  await page.getByRole("textbox", { exact: true, name: "Full name" }).fill("Creative Managed");
  await selectEditorSection(page, "Publishing");
  await page.getByLabel("Username", { exact: true }).fill(`managed-portfolio-${n}`);
  await page.getByRole("button", { name: "Save changes" }).click();
  await confirmPublication(page);
  await expect(page.locator(".editor-success")).toContainText("Saved");
  await expect(page).toHaveURL(editorUrl);
  await page.reload();
  await openEditor(page);
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Creative Managed",
  );
  await selectEditorSection(page, "AI profile");
  await expect(page.locator(".ai-profile-json")).toContainText("Creative Managed");
  await selectEditorSection(page, "Profile");
  const visitor = await context.browser()?.newContext();
  if (!visitor) throw new Error("Missing browser");
  const publicPage = await visitor.newPage();
  await publicPage.goto(`http://localhost:3100/managed-portfolio-${n}`);
  await expect(publicPage.getByRole("heading", { level: 1 })).toContainText("Creative Managed");
  await selectEditorSection(page, "Publishing");
  await page.getByRole("button", { exact: true, name: "Withdraw public website and CV" }).click();
  await expect(page.getByText("Your saved draft is private until you publish it.")).toBeVisible();
  expect((await publicPage.reload())?.status()).toBe(404);
  await showEditorPreview(page);
  await page.getByLabel("Owner account email").fill("missing@example.test");
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Transfer portfolio" }).click();
  await expect(page.locator(".editor-alert")).toContainText("sign in with Google");
  await page.getByLabel("Owner account email").fill(recipient.email);
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Transfer portfolio" }).click();
  await expect(page).toHaveURL("/studio/portfolios");
  await expect(page.getByRole("link", { name: "Edit portfolio" })).toHaveCount(0);
  expect((await page.request.get(`${editorUrl}/cv.pdf`)).status()).toBe(403);
  expect((await page.goto(editorUrl))?.status()).toBe(404);
  await context.clearCookies();
  await signInAs(context, recipient);
  await page.goto(`/managed-portfolio-${n}/edit`);
  await openEditor(page);
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Creative Managed",
  );
  expect((await page.goto("/studio/portfolios"))?.status()).toBe(404);
  await visitor.close();
});

test("admin appearance controls stay separate and compact", async ({ page, seedOwner }) => {
  const { username } = await seedOwner("manager");
  await page.goto("/studio/portfolios");
  const launcher = page.getByRole("button", { name: "Appearance controls" });
  const profileMenu = page.getByRole("button", {
    exact: true,
    name: `Profile menu, ${username?.slice(0, 2).toUpperCase() ?? "U"}`,
  });
  const settings = page.getByRole("button", { exact: true, name: "Theme settings" });
  await launcher.click();
  await expect(settings).toBeVisible();
  const a = await profileMenu.boundingBox();
  const b = await settings.boundingBox();
  expect(a).not.toBeNull();
  expect(b).not.toBeNull();
  if (a && b) {
    const separateHorizontally = a.x + a.width <= b.x || b.x + b.width <= a.x;
    const separateVertically = a.y + a.height <= b.y || b.y + b.height <= a.y;
    expect(separateHorizontally || separateVertically).toBe(true);
  }
  await settings.click();
  await page.getByRole("button", { exact: true, name: "Font size: 6xl" }).click();
  await page.getByRole("button", { exact: true, name: "Spacing: Spacious" }).click();
  await page
    .getByRole("group", { name: "Brand palette" })
    .getByText("Violet", { exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeInViewport();
  await page.keyboard.press("Escape");
  await page.reload();
  await openEditor(page);
  await expect(page.locator("html")).toHaveAttribute("data-font-size", "6xl");
  await expect(launcher).toHaveCSS("width", "40px");
  await expect(profileMenu).toHaveCSS("width", "40px");
  await profileMenu.click();
  await expect(page.getByRole("menuitem", { name: "Manage portfolios" })).toHaveAttribute(
    "href",
    "/studio/portfolios",
  );
  await page.keyboard.press("Escape");
  await launcher.click();
  await expect(settings).toHaveCSS("width", "32px");
  const header = await page.getByRole("banner").boundingBox();
  expect(header).not.toBeNull();
  if (header) expect(header.height).toBeLessThan(220);
  await expect(
    page.getByRole("heading", { exact: true, name: "Manage portfolios" }),
  ).toBeInViewport();
  await settings.click();
  await page
    .getByRole("button", { name: "Reset appearance" })
    .filter({ hasText: "Reset appearance" })
    .click();
  await page.keyboard.press("Escape");
});
