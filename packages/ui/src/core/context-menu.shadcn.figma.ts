// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=12-393
// source=packages/ui/src/core/context-menu.tsx
// component=ContextMenu

import figma from "figma";

import { instances, join, jsxText, text } from "../../scripts/code-connect/shadcn/layers";
import { menuDisabled, menuHeading, menuLabel } from "../../scripts/code-connect/shadcn/menu-items";

const entries = instances(figma.selectedInstance, "menu item");
const { renderProp } = figma.helpers.react;
const contents = join(
  entries.map((entry) => {
    if (menuHeading(entry)) {
      return figma.code`
      <ContextMenuSeparator />
      <ContextMenuLabel>${jsxText(text(entry, "Section Title", "People"))}</ContextMenuLabel>
    `;
    }
    return figma.code`<ContextMenuItem${renderProp("disabled", menuDisabled(entry))}>${jsxText(menuLabel(entry))}</ContextMenuItem>`;
  }),
);

export default {
  example: figma.code`
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} className="grid min-h-24 place-items-center rounded-md border">
        Right-click or press Shift+F10
      </ContextMenuTrigger>
      <ContextMenuContent>${contents}</ContextMenuContent>
    </ContextMenu>
  `,
  id: "shadcn-foundation-context-menu",
  imports: [
    'import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuTrigger } from "@shared/ui/core/context-menu";',
  ],
};
