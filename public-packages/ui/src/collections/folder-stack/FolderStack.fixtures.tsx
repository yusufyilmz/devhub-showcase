import { Typography } from "../../typography/typography";
import type { FolderStackEntry } from "./FolderStack";

export const reviewFolders: FolderStackEntry[] = [
  {
    content: (
      <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
        Final plans and notes for the reading room renovation.
      </Typography>
    ),
    id: "reading",
    metadata: "June 2025",
    title: "Reading room plans",
  },
  {
    content: (
      <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
        Finish samples, textiles and the wood palette.
      </Typography>
    ),
    id: "samples",
    metadata: "February 2025",
    title: "Material samples",
  },
  {
    content: (
      <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
        Signage designs for the Atlas studio.
      </Typography>
    ),
    id: "signs",
    metadata: "April 2025",
    title: "Sign designs",
  },
];
