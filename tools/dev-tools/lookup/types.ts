export type LookupKind =
  | "symbol"
  | "capability"
  | "design"
  | "docs"
  | "skills"
  | "catalog"
  | "ledger"
  | "section";
export interface LookupOptions {
  audience?: CatalogAudience;
  cursor?: string;
  format?: "json" | "text";
  limit?: number;
  maxTokens?: number;
  package?: string;
  root?: string;
}
export type LookupSource = Exclude<LookupKind, "section" | "ledger"> | "figma";
/** Props read from the symbol's own `<Name>Props` type. */
export interface PropsSummary {
  /** Referenced types whose props are not expanded, such as ComponentProps<"button">. */
  from: string[];
  /** Props declared in the component's own types, as `name?: type`. */
  own: string[];
  type: string;
}
/**
 * Where an exported symbol is used, shown, documented and covered. Paths are repository-relative.
 * A search page carries the compact form; the record id view adds every list, props and links.
 */
export interface SymbolUsage {
  catalogs: string[];
  /** Compact form only: how many docs, skills and tests mention the symbol. */
  counts?: { docs: number; skills: number; tests: number };
  docs?: string[];
  figma: string[];
  figmaLinks?: string[];
  /** What looks missing. Empty when nothing is. */
  hints: string[];
  props?: PropsSummary;
  skills?: string[];
  stories: string[];
  storyNames?: string[];
  tests?: string[];
  usedIn: { count: number; files?: string[]; owners: string[] };
}
export interface LookupRecord {
  anchor?: string;
  artifact: string;
  audience?: CatalogAudience;
  constraints?: string[];
  content?: string;
  export?: string;
  heading?: string;
  id: string;
  import?: string;
  kind?: "type" | "value";
  name?: string;
  package?: string;
  preview?: boolean;
  purpose?: string;
  sources?: LookupSource[];
  subpath?: string;
  usage?: SymbolUsage;
  versions: Record<string, string>;
}
export type LookupStatus = "ok" | "ambiguous" | "no_match" | "budget_too_small" | "error";
export interface LookupResponse {
  accounting: {
    package: "js-tiktoken";
    version: "1.0.21";
    encoding: "cl100k_base";
    estimate: "encoding-specific; not conversation billing";
    maxTokens: number;
    tokens: number;
  };
  cursor?: string;
  error?: { code: string; message: string };
  hasMore: boolean;
  locator?: Pick<LookupRecord, "id" | "artifact" | "heading" | "anchor">;
  results: LookupRecord[];
  selected: number;
  sources?: Record<LookupSource, number>;
  status: LookupStatus;
  suggestions?: string[];
  total: number;
  unresolved?: number;
}
export interface LookupOutput {
  diagnostic?: string;
  exitCode: 0 | 2 | 3 | 4;
  response: LookupResponse;
  stdout: string;
}
export class LookupError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

export type CatalogAudience = "UI" | "SERVER" | "SHARED";
