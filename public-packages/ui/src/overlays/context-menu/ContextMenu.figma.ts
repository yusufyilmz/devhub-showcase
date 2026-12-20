// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=228-3419
// source=public-packages/ui/src/overlays/context-menu/ContextMenu.tsx
// component=ContextMenu

import figma from "figma";

export default {
  example: figma.code`<ContextMenu>
  <ContextMenuTrigger>Document canvas</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Rename</ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>Personal</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
    <ContextMenuItem disabled>Duplicate</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem checked>Show grid</ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  id: "mydevstudio-v2-context-menu",
  imports: [
    'import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@mydevstudio/ui/context-menu";',
  ],
  metadata: { nestable: false },
};
