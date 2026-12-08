# Figma inventories

These three files are reference snapshots. Use their records for source and design evidence, and verify current code or Figma when a decision depends on live state.

| Inventory | Use |
| --- | --- |
| [UI family ledger](figma-ui-family-ledger.json) | React families, owners, source files, stories, tests, Code Connect, and public exports |
| [Screen inventory](figma-screen-inventory.json) | V12 screen IDs, groups, and reference links |
| [Template and Create inventory](figma-templates-create-inventory.json) | App screens, template catalog, and creation states |

## Look up a record

Run these commands from the repository root. Start with one or two results and use the returned record ID to follow up.

```sh
pnpm --silent lookup figma "actions/button" --limit 2 --max-tokens 1500
pnpm --silent lookup figma "118:856" --limit 1 --max-tokens 1000
pnpm --silent lookup section '<record ID>' --max-tokens 1500
```

The lookup command reads JSON under `docs/designs` locally and returns bounded rows or entries. Use a targeted `jq` expression when you need counts or computed filters.

## Query one inventory

```sh
family=docs/designs/figma-ui-family-ledger.json
screens=docs/designs/figma-screen-inventory.json
templates=docs/designs/figma-templates-create-inventory.json

jq -c '.families[] | select(.family == "actions/button") | {family,owner,gaps}' "$family"
jq -c '{count,groupCounts}' "$screens"
jq -c '.templateCatalog | keys' "$templates"
```

Keep each inventory's provenance when updating individual records. Validate edits with `jq empty`.
