"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type CompanionLayout = { x: number; y: number; size?: number; hidden?: boolean };
export interface CompanionLayoutStorage {
  readLayout: (agent: string) => CompanionLayout | undefined;
  subscribe: (refresh: () => void) => () => void;
  writeLayout: (agent: string, layout: CompanionLayout) => void;
}

export const CompanionLayoutContext = createContext<CompanionLayoutStorage | null>(null);

export function useCompanionLayout(agent: string, enabled = true) {
  const storage = useContext(CompanionLayoutContext);
  const [layout, setLayout] = useState<CompanionLayout>();
  useEffect(() => {
    if (!enabled) return;
    const refresh = () => setLayout(storage?.readLayout(agent));
    refresh();
    return storage?.subscribe(refresh);
  }, [agent, enabled, storage]);
  function save(next: CompanionLayout) {
    setLayout(next);
    storage?.writeLayout(agent, next);
  }
  return { layout, save };
}
