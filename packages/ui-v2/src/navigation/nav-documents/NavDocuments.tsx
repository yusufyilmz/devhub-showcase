"use client";

import {
  NavProjects,
  type NavProjectsItem,
  type NavProjectsProps,
} from "../nav-projects/NavProjects";

export type NavDocumentsItem = NavProjectsItem;
export type NavDocumentsProps = NavProjectsProps;

/** A labelled list of documents with an action menu per row, such as a brief or a delivery plan. */
export function NavDocuments({ label = "Documents", ...props }: NavDocumentsProps) {
  return <NavProjects data-slot="nav-documents" label={label} {...props} />;
}
