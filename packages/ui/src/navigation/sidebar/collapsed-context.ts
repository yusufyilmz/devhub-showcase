"use client";

import { createContext } from "react";

/** Set by Sidebar in its icon rail, so rows inside it show icons without labels. */
export const SidebarCollapsedContext = createContext(false);
