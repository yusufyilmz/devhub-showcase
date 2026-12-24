import { JsonLd } from "./JsonLd";
import { type ArticleSchemaInput, createArticleSchema } from "./schema";

/** A post, project or page with its breadcrumb trail, linked to `SiteSchema`. */
export function ArticleSchema(props: ArticleSchemaInput) {
  return <JsonLd data={createArticleSchema(props)} />;
}
