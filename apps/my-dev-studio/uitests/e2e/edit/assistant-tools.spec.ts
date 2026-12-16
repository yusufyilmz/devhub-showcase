import { mockAssistantActions } from "../support/assistant-actions";
import { openEditor, selectEditorSection } from "../support/editor";
import { expect, test } from "../support/fixture-owners";

test("writing alternatives and section feedback require review and never autosave", async ({
  page,
  seedOwner,
}) => {
  const { username } = await seedOwner("assistant-tools");
  let selectedTask: unknown;
  const assistant = await mockAssistantActions(page, ({ task }) => {
    selectedTask = task;
    const feedback = task?.kind === "feedback";
    return {
      changes: feedback
        ? [
            {
              field: "title",
              reason: "Shorter wording",
              value: JSON.stringify("Frontend engineer"),
            },
          ]
        : [
            {
              field: "summary",
              reason: "Same facts, friendly tone",
              value: JSON.stringify("Creates accessible interfaces."),
            },
          ],
      feedback: feedback
        ? [
            {
              field: "summary",
              issue: "No audience is supplied",
              needsInput: true,
              recommendation: "Add the audience if you can support it.",
            },
          ]
        : [],
      summary: feedback ? "A clearer introduction" : "A writing alternative",
    };
  });
  await page.goto(`/${username}/edit`);
  await openEditor(page);
  await selectEditorSection(page, "AI assistant");
  await page.getByRole("combobox", { name: /^What do you want help with/ }).selectOption("writing");
  await page.getByRole("combobox", { name: /^Writing tone/ }).selectOption("friendly");
  await page.getByRole("combobox", { name: /^Writing length/ }).selectOption("concise");
  await page.getByRole("button", { exact: true, name: "Generate proposal" }).click();
  await expect(page.getByText("A writing alternative", { exact: true })).toBeVisible();
  expect(selectedTask).toMatchObject({
    field: "summary",
    kind: "writing",
    length: "concise",
    tone: "friendly",
  });
  await expect(
    page.getByRole("button", { exact: true, name: "Apply selected changes to draft" }),
  ).toBeDisabled();
  await page.getByRole("checkbox", { exact: true, name: "summary" }).check();
  await page.getByRole("button", { exact: true, name: "Apply selected changes to draft" }).click();
  await page.getByRole("button", { exact: true, name: "Undo AI changes" }).click();
  await page
    .getByRole("combobox", { name: /^What do you want help with/ })
    .selectOption("feedback");
  await page.getByRole("button", { exact: true, name: "Generate proposal" }).click();
  await expect(page.getByRole("region", { name: "Portfolio feedback" })).toContainText(
    "No audience is supplied",
  );
  await expect(page.getByText("Needs your facts or decision", { exact: true })).toBeVisible();
  await page.getByRole("button", { exact: true, name: "Reject all proposed changes" }).click();
  await expect(
    page.getByRole("button", { exact: true, name: "Apply selected changes to draft" }),
  ).toBeDisabled();
  await page.getByRole("button", { exact: true, name: "Edit summary" }).click();
  await expect(page.getByRole("textbox", { exact: true, name: "Short introduction" })).toHaveValue(
    "Builds accessible interfaces.",
  );
  expect(assistant.saves).toBe(0);
});
