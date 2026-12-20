import { runCatalogCli } from "../../catalog/cli.ts";
import { renderUiCatalogMarkers } from "../../catalog/ui-registry.ts";

runCatalogCli(process.argv.slice(2), undefined, renderUiCatalogMarkers, true);
