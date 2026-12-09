// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1-78
// source=packages/ui/src/core/alert-dialog.tsx
// component=AlertDialog

import figma from "figma";

import { firstText, instances, jsxText, text } from "../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const title = text(layer, "Title", "Are you sure?");
const description =
  "This action cannot be undone. This will permanently delete your account and remove your data from our servers.";
const [cancel, confirm] = instances(layer, "button");

export default {
  example: figma.code`
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="outline">Delete account</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>${jsxText(title)}</AlertDialogTitle>
          <AlertDialogDescription>${jsxText(text(layer, description, description))}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>${jsxText(cancel ? firstText(cancel, "Cancel") : "Cancel")}</AlertDialogCancel>
          <AlertDialogAction>${jsxText(confirm ? firstText(confirm, "Continue") : "Continue")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  `,
  id: "shadcn-foundation-alert-dialog",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@shared/ui/core/alert-dialog";',
  ],
};
