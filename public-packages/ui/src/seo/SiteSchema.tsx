import { JsonLd } from "./JsonLd";
import { createSiteSchema, type SiteSchemaInput } from "./schema";

/** The website and its publisher. Page schemas point back to it by `@id`. */
export function SiteSchema(props: SiteSchemaInput) {
  return <JsonLd data={createSiteSchema(props)} />;
}
