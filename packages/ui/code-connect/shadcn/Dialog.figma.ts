// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=4-329
// source=packages/ui/src/overlays/dialog/Dialog.tsx
// component=Dialog

import figma from "figma";

import { firstText, jsxText, text } from "./layers";

const layer = figma.selectedInstance;
const title = text(layer, "Title", "Edit profile");
const description = "Make changes to your profile here. Click save when you're done.";
const button = layer.findInstance("button");
const save = button.type === "INSTANCE" ? firstText(button, "Save changes") : "Save changes";

export default {
  example: figma.code`
    <Dialog>
      <DialogTrigger asChild><Button>${jsxText(title)}</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>${jsxText(title)}</DialogTitle>
          <DialogDescription>${jsxText(text(layer, description, description))}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="foundation-profile-name">${jsxText(text(layer, "Name", "Name"))}</Label>
          <Input id="foundation-profile-name" name="name" autoComplete="name" />
          <Label htmlFor="foundation-profile-username">${jsxText(text(layer, "Username", "Username"))}</Label>
          <Input id="foundation-profile-username" name="username" autoComplete="username" />
        </div>
        <DialogFooter><Button>${jsxText(save)}</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  `,
  id: "shadcn-foundation-dialog",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@shared/ui/dialog";',
    'import { Input } from "@shared/ui/core/input";',
    'import { Label } from "@shared/ui/core/label";',
  ],
};
