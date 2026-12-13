# Figma lookup

## Look up a record

Search the [migration register](ui-migration-register.csv) by master ID, family or source path. Results cover current family rows, excluding the v1 baseline and variant lists.

```sh
pnpm --silent lookup figma "118:856" --limit 1 --max-tokens 800
pnpm --silent lookup section '<record ID>' --max-tokens 800
```

Check screens and templates on the [live Figma pages](README.md#figma-library). Use the [Plugin API](../../packages/ui/tools/design-library.md#look-up-one-variable-or-frame) for current layer values and bindings.
