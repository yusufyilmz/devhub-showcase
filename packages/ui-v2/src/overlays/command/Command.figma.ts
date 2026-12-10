// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=241-4772
// source=packages/ui-v2/src/overlays/command/Command.tsx
// component=Command

import figma from "figma";

export default {
  example: figma.code`<Command>
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem value="new-document">New document <CommandShortcut>⌘N</CommandShortcut></CommandItem>
      <CommandItem value="calendar">Calendar</CommandItem>
      <CommandItem disabled value="account">Account</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
  id: "mydevstudio-v2-command",
  imports: [
    'import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@shared/ui-v2/command";',
  ],
  metadata: { nestable: false },
};
