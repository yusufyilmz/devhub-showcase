// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=57-1305
// source=packages/ui/src/core/command.tsx
// component=Command

import figma from "figma";

import { instances, join, jsxText, text } from "../../scripts/code-connect/shadcn/layers";
import { menuDisabled, menuHeading, menuLabel } from "../../scripts/code-connect/shadcn/menu-items";

const [search, ...entries] = instances(figma.selectedInstance, "menu item");
const placeholder = search ? menuLabel(search) : "Type a command or search...";
const groups: { heading: string; items: typeof entries }[] = [];
for (const entry of entries) {
  if (menuHeading(entry)) {
    const heading = groups.length === 0 ? "Suggestions" : "Settings";
    groups.push({ heading: text(entry, "Section Title", heading), items: [] });
  } else {
    if (groups.length === 0) groups.push({ heading: "Suggestions", items: [] });
    groups.at(-1)?.items.push(entry);
  }
}

const { renderProp } = figma.helpers.react;
const contents = join(
  groups.map(
    ({ heading, items }, index) => figma.code`
  ${index > 0 ? figma.code`<CommandSeparator />` : null}
  <CommandGroup heading={${JSON.stringify(heading)}}>
    ${join(items.map((item) => figma.code`<CommandItem${renderProp("disabled", menuDisabled(item))}>${jsxText(menuLabel(item))}</CommandItem>`))}
  </CommandGroup>
`,
  ),
);

export default {
  example: figma.code`
    <Command className="rounded-lg border">
      <CommandInput placeholder={${JSON.stringify(placeholder)}} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        ${contents}
      </CommandList>
    </Command>
  `,
  id: "shadcn-foundation-command",
  imports: [
    'import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@shared/ui/core/command";',
  ],
};
