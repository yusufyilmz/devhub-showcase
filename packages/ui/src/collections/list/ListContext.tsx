"use client";

import { createContext, useContext } from "react";

export type ListStyle = "disc" | "circle" | "square" | "decimal" | "none";

type ListContextValue = {
  listStyle: ListStyle;
};

/** Passes the list marker style to its items. Outside a List, items use the default disc. */
export const ListContext = createContext<ListContextValue>({ listStyle: "disc" });

export function useListContext() {
  return useContext(ListContext);
}
