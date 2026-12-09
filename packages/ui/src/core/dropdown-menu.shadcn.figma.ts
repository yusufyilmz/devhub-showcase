// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=4-6588
// source=packages/ui/src/core/dropdown-menu.tsx
// component=DropdownMenu

import figma from "figma";

import { instances, join, jsxText, text } from "../../scripts/code-connect/shadcn/layers";
import { menuDisabled, menuHeading, menuLabel } from "../../scripts/code-connect/shadcn/menu-items";

const entries = instances(figma.selectedInstance, "menu item");
const { renderProp } = figma.helpers.react;
const contents = join(
  entries.map((entry, index) => {
    if (menuHeading(entry)) {
      const title = text(entry, "Section Title", "My Account");
      return figma.code`<DropdownMenuLabel>${jsxText(title)}</DropdownMenuLabel>
<DropdownMenuSeparator />`;
    }
    const shortcutLabel = entry.getBoolean("right text") ? entry.getString("right label") : "";
    const shortcut = shortcutLabel
      ? figma.code`<DropdownMenuShortcut>${jsxText(shortcutLabel)}</DropdownMenuShortcut>`
      : null;
    const item = figma.code`<DropdownMenuItem${renderProp("disabled", menuDisabled(entry))}>${jsxText(menuLabel(entry))}${shortcut}</DropdownMenuItem>`;
    return index === entries.length - 1 ? figma.code`<DropdownMenuSeparator />${item}` : item;
  }),
);

export default {
  example: figma.code`
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">My account</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="start">${contents}</DropdownMenuContent>
    </DropdownMenu>
  `,
  id: "shadcn-foundation-dropdown-menu",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "@shared/ui/core/dropdown-menu";',
  ],
};
