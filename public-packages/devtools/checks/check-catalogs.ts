import { runCatalogCli } from "../generators/catalog/cli.ts";

runCatalogCli(process.argv.slice(2), undefined, undefined, true);
