import figma, { type InstanceHandle } from "figma";

import { jsxText, text } from "./layers";

export function radioOption(layer: InstanceHandle, value: string) {
  const id = `foundation-radio-${value}`;
  const label = text(layer, "Default", "Default");
  return figma.code`
    <div className="flex items-center gap-2">
      <RadioGroupItem id={${JSON.stringify(id)}} value={${JSON.stringify(value)}} />
      <Label htmlFor={${JSON.stringify(id)}}>${jsxText(label)}</Label>
    </div>
  `;
}

export function radioSelected(layer: InstanceHandle) {
  return layer.getEnum("state", { defaukt: false, selected: true });
}

export function accordionItem(layer: InstanceHandle, value: string) {
  const question = text(layer, "Is it accessible", "Is it accessible?");
  const answer = "Yes. It adheres to the WAI-ARIA design pattern.";
  return figma.code`
    <AccordionItem value={${JSON.stringify(value)}}>
      <AccordionTrigger>${jsxText(question)}</AccordionTrigger>
      <AccordionContent>${jsxText(text(layer, answer, answer))}</AccordionContent>
    </AccordionItem>
  `;
}

export function accordionOpen(layer: InstanceHandle) {
  return layer.getEnum("State", { closed: false, open: true });
}
