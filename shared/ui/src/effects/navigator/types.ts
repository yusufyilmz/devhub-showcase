export type NavigatorEntry = { id: string; title: string; description?: string };

export type NavigatorDiscovery = {
  /** Which elements become entries when `items` is left out. */
  selector?: string;
  /** Which heading names an entry. Elements without their own heading are skipped. */
  headingSelector?: string;
  /** Supply IDs for sections without one. The index starts at 1. */
  getFallbackId?: (index: number) => string;
};

export type NavigatorProps = NavigatorDiscovery & {
  /** Entries to list. Each `id` is the id of an element on the page. */
  items?: NavigatorEntry[];
  /** Accessible name of the rail. */
  label?: string;
  /** Accessible name of each marker link. */
  getItemLabel?: (entry: NavigatorEntry) => string;
};
