import { createPageForgeServicesComposition } from "@internal/types/page";

import { importServicesComposition } from "../document/sections/documents";

export const id = (n: number) => `10000000-0000-4000-8000-${n.toString().padStart(12, "0")}`;
export const text = (n: number) => ({ body: "Hello", id: id(n), kind: "text" as const });
export function services() {
  return importServicesComposition(
    createPageForgeServicesComposition({
      groupId: id(2),
      itemIds: [id(3), id(4)],
      section: {
        document: {
          heading: "Services",
          items: [{ title: "Private dining" }, { title: "Catering" }],
          kind: "list",
          schemaVersion: 1,
        },
        id: id(1),
      },
    }),
  );
}

//keep fixtures like this
