import type figma from "figma";

type LocalTemplate = {
  id: string;
  render(instance: figma.InstanceHandle): {
    example: figma.TemplateStringResult;
    imports: string[];
  };
};

// Preview runs the published child even when its local template has been fixed.
// Only retry stale property IDs on a known child. Preserve other swaps and failures.
export function nestedExample(instance: figma.InstanceHandle, ...templates: LocalTemplate[]) {
  const published = instance.executeTemplate().example;
  const errors = published.filter((part) => part.type === "ERROR");
  if (
    !errors.length ||
    !errors.every((error) => /^Property not found: .+#\d+:\d+$/.test(error.message))
  ) {
    return published;
  }
  const template = templates.find((candidate) => candidate.id === instance.codeConnectId());
  if (!template) return published;

  const { example, imports } = template.render(instance);
  return example.sections.map((part, index) =>
    index === 0 && part.type === "CODE"
      ? { ...part, nestedImports: [...imports, ...(part.nestedImports ?? [])] }
      : part,
  );
}
