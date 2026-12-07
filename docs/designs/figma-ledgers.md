# Figma ledgers (large JSON)

Four JSON ledgers hold Figma and source evidence. They are too large to read whole (the coverage audit is about 3 MB). Search them with the ledger command, which returns one row or entry at a time:

```sh
pnpm --silent lookup ledger "actions/button" --limit 2 --max-tokens 1500
pnpm --silent lookup ledger "118:856" --limit 1
pnpm --silent lookup section '<id from a result>' --max-tokens 4000   # full row when it did not fit
```

`lookup ledger` indexes every `.json` file under `.agents/plans`. Each record is a row (for example `families[actions/button]`) or a small entry (for example `liveRefresh2026_12_07.archivedTotals`), with the file name in its heading. Use the keys below and `jq` when you need a computed answer such as counts or filters. Never open a ledger with Read, `cat` or an unbounded `jq .`.

| Ledger | Size | Use |
| --- | --- | --- |
| [UI coverage audit](../../.agents/plans/2026-12-06-figma-ui-coverage-audit.json) | 3.1 MB | Source-to-design evidence, master IDs, Code Connect mappings |
| [UI family ledger](../../.agents/plans/2026-12-07-figma-ui-family-ledger.json) | 167 KB | React families: source, stories, tests, Code Connect, exports, owner |
| [V12 screen inventory](../../.agents/plans/2026-12-05-figma-v12-screen-inventory.json) | 14 KB | 64 V12 screens and group counts |
| [Template and Create inventory](../../.agents/plans/2026-12-05-figma-templates-create-inventory.json) | 50 KB | App screens, template catalog, creation states |

Run `jq` from the repository root. Print key names and sizes first, then drill in.

## UI coverage audit

Top-level keys: `activeMasters`, `auxiliaryPages`, `census`, `classification`, `externalAliases`, `figmaOnlyExamples`, `foundationCollections`, `mappingFiles` (70), `mappingTargetAncestry`, `pageSnapshot`, `selectedMasterVariantsAndLocalInstances`, `sourceExportRows` (721), `technicalNamedValues`, `pathRefresh`, `liveRefresh2026_12_07`. Rows in `activeMasters` are `[id, name, type, parentId, variantCount, props, …]`.

```sh
F=.agents/plans/2026-12-06-figma-ui-coverage-audit.json
jq 'to_entries|map({k:.key,t:(.value|type),n:(.value|length?)})' $F          # keys and sizes
jq '.census' $F                                                              # counts and status totals
jq '.liveRefresh2026_12_07|{activeTotals,archivedTotals,icons}' $F           # December 7 live totals
jq '.liveRefresh2026_12_07.versusDec6Ledger|map_values(del(.ledgerOnly))' $F # live vs ledger rows
jq '.sourceExportRows[]|select(.designNodes|index("118:856"))|{designStatus,contractStatus}' $F
jq '.pathRefresh.needsReview' $F                                             # source paths still unresolved
```

`pathRefresh.previousPath` maps December 6 source paths to the current tree. `liveRefresh2026_12_07.activePages.<pageId>.masterIds` lists the live master IDs.

## UI family ledger

Keys: `families` (279 rows), `scope`, `classificationNote`, `date`, `base`. Row fields: `family`, `owner`, `classification` (`visual` or `excluded-non-visual`), `source`, `stories`, `tests`, `codeConnect`, `publicExports`, `sharedPackageDeps`, `gaps`.

```sh
F=.agents/plans/2026-12-07-figma-ui-family-ledger.json
jq '.families[]|select(.family=="actions/button")' $F
jq '[.families[]|select(.classification=="visual" and (.gaps|index("no-code-connect")))|.family]' $F
jq '.families|group_by(.family|split("/")[0])|map({group:.[0].family|split("/")[0],n:length})' $F
```

## V12 screen inventory

Keys: `count`, `groupCounts`, `screens` (64), `source`, `queryParameter`.

```sh
F=.agents/plans/2026-12-05-figma-v12-screen-inventory.json
jq '{count,groupCounts}' $F
jq '.screens[0]' $F        # row shape, then filter with select()
```

## Template and Create inventory

Keys: `appScreens` (21), `templateCatalog`, `proposedCreationStates`, `existingCreationReferences`, `statusDefinitions`, `priorityOrder`, `productionOwnership`, `editorContinuation`, `deferredTopics`, `figma`.

```sh
F=.agents/plans/2026-12-05-figma-templates-create-inventory.json
jq '.statusDefinitions' $F
jq '.templateCatalog|keys' $F
jq '.appScreens[0]' $F
```

## Rules

- Refresh the audit and family ledgers in place and keep historical provenance (`previousPath`, archived IDs).
- Edit a ledger by key with a script, then parse it (`jq empty <file>`). Do not reformat it: Biome ignores these files and a reformat creates a huge diff.
- Update the totals in this page when a ledger's shape changes.
