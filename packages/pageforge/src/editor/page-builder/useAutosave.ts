import { useEffect, useRef } from "react";

const pause = 2000;

/**
 * Saves once editing pauses. One version of the page is tried only once, so a failed save waits
 * for the next change. Returns a way to leave a version for the owner to save.
 */
export function useAutosave<T>({
  enabled,
  revision,
  blocked,
  page,
  saved,
  save,
}: {
  enabled: boolean;
  /** A page that was never saved waits for its owner. */
  revision: number;
  /** Anything that must be settled before saving. */
  blocked: unknown[];
  page: T;
  saved: T | undefined;
  save: () => void;
}) {
  // The page as opened is not a change, so opening it never saves.
  const tried = useRef(page);
  const latest = useRef(save);
  latest.current = save;
  const ready = enabled && revision > 0 && !blocked.some(Boolean);
  useEffect(() => {
    if (!ready || page === saved || page === tried.current) return;
    const timer = setTimeout(() => {
      tried.current = page;
      latest.current();
    }, pause);
    return () => clearTimeout(timer);
  }, [ready, page, saved]);
  return (version: T) => {
    tried.current = version;
  };
}
