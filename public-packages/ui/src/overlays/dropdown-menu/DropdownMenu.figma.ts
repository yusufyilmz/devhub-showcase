// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2671-4843
// source=public-packages/ui/src/overlays/dropdown-menu/DropdownMenu.tsx
// component=DropdownMenuContent

import figma from "figma";

export default {
  example: figma.code`<DropdownMenuContent label="Document"><DropdownMenuItem shortcut="⌘D">Duplicate</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem destructive disabled>Delete</DropdownMenuItem></DropdownMenuContent>`,
  id: "mydevstudio-v2-dropdown-menu",
  imports: [
    'import { DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@mydevstudio/ui/dropdown-menu";',
  ],
  metadata: { nestable: true },
};
