import figma, { type InstanceHandle } from "figma";

export function text(layer: InstanceHandle, name: string, fallback = "") {
  const match = layer.findText(name);
  return match.type === "TEXT" ? match.textContent : fallback;
}

export function instances(layer: InstanceHandle, name: string) {
  return layer
    .findLayers((child) => child.type === "INSTANCE" && child.name === name, {
      traverseInstances: true,
    })
    .filter((child) => child.type === "INSTANCE");
}

export function jsxText(value: string) {
  return figma.code`{${JSON.stringify(value)}}`;
}

export function jsxStringProp(name: string, value: string | undefined) {
  return value === undefined ? null : figma.code` ${name}={${JSON.stringify(value)}}`;
}

export function join(parts: ReturnType<typeof figma.code>[]) {
  return parts.reduce(
    (result, part) => figma.code`${result}
${part}`,
    figma.code``,
  );
}

export function firstText(layer: InstanceHandle, fallback: string) {
  const match = layer
    .findLayers((child) => child.type === "TEXT")
    .find((child) => child.type === "TEXT");
  return match?.textContent ?? fallback;
}
