export async function chooseOption(trigger, value) {
  await trigger.click();
  await trigger.page().getByRole("listbox").locator(`[data-value="${value}"]`).click();
}
