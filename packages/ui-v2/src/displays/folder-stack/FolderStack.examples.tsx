import type { FolderStackEntry } from "./FolderStack";

export const reviewFolders: FolderStackEntry[] = [
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Final plans and notes for the reading room renovation.
      </p>
    ),
    id: "reading",
    metadata: "June 2025",
    title: "Reading room plans",
  },
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Finish samples, textiles and the wood palette.
      </p>
    ),
    id: "samples",
    metadata: "February 2025",
    title: "Material samples",
  },
  {
    content: <p className="text-sm text-muted-foreground">Signage designs for the Atlas studio.</p>,
    id: "signs",
    metadata: "April 2025",
    title: "Sign designs",
  },
];
