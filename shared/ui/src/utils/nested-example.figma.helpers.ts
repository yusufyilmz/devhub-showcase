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
  return template ? localExample(instance, template) : published;
}

// Some old child templates stringify errors or emit invalid JSX without
// returning an ERROR section. Match the template ID before using local code.
export function withTemplate(template: LocalTemplate) {
  return (child: figma.InstanceHandle) =>
    child.codeConnectId() === template.id
      ? localExample(child, template)
      : child.executeTemplate().example;
}

function localExample(instance: figma.InstanceHandle, template: LocalTemplate) {
  const { example, imports } = template.render(instance);
  return example.sections.map((part, index) =>
    index === 0 && part.type === "CODE"
      ? { ...part, nestedImports: [...imports, ...(part.nestedImports ?? [])] }
      : part,
  );
}
