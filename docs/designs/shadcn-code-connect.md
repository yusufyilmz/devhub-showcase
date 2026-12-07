# shadcn Foundation Code Connect

**Updated:** 2026-12-07. **Source baseline:** [repository main at `5cfa8f65`](https://github.com/yusufyilmz/devhub-showcase/commit/5cfa8f6532de65c9e20d56d117a791d250241da4). This is a mapping reference and verification guide, not another execution plan. The [React and Code Connect plan](../../.agents/plans/2026-12-07-figma-library-react-code-connect.md) owns implementation and publication. See the [design index](README.md) for the visual review programme.

The [Foundation area](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=762-10589) is part of the [MyDevStudio UI page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=116-794). The previous review identified 24 Foundation mapping templates, distinguished by the `.shadcn.figma.ts` suffix. The current source census confirms 24 such files under `packages/ui/src`, but they no longer all live in `src/core` after the package reorganization. Source files are not proof of valid live mappings.

## Mapping locations

| Owner directory                                | Template files at the inspected revision |
| ---------------------------------------------- | ---------------------------------------: |
| [core](../../packages/ui/src/core)             |                                       12 |
| [forms](../../packages/ui/src/forms)           |                                        9 |
| [layout](../../packages/ui/src/layout)         |                                        1 |
| [navigation](../../packages/ui/src/navigation) |                                        2 |
| **Total**                                      |                                   **24** |

Read the colocated source and [UI export map](../../packages/ui/package.json) before changing any example. Use the real public import; an internal folder move does not require inventing a new public entry point. For example, Input now lives in `packages/ui/src/forms/input` but `@shared/ui/core/input` remains an explicit public export. Menubar is in the navigation owner and its mapping emits `@shared/ui/navigation/menubar`. The current custom Button mapping is under `packages/ui/src/actions/button`; do not recreate `src/core/button.tsx` to match obsolete instructions.

The older inventory excluded Foundation masters for Button (`1:85`), Switch (`9:338`), Dialog (`4:329`), ScrollArea (`20:1084`) and InlineCode (`21:1344`). Recheck these against the current canonical masters, public exports and approved mapping ownership. An older Foundation node is not automatically an additional publication target if the relevant canonical MyDevStudio master is already mapped. The custom Button set at `118:856` is a distinct existing mapping target.

## Configuration gap

The inspected configuration files still use the pre-reorganization flat `src/core` glob:

| Configuration | Current pattern | Consequence |
| --- | --- | --- |
| [figma.shadcn.config.json](../../figma.shadcn.config.json) | Include `packages/ui/src/core/*.shadcn.figma.ts` | Matches only the 12 remaining core templates |
| [figma.config.json](../../figma.config.json) | Include `packages/ui/src/**/*.figma.ts`; exclude `packages/ui/src/core/*.shadcn.figma.ts` | The 12 relocated Foundation files are eligible for the custom configuration |
| [Foundation TypeScript project](../../packages/ui/code-connect/shadcn/tsconfig.json) | Include `../../src/core/*.shadcn.figma.ts` | The relocated templates are outside the dedicated explicit include pattern |

These are static file-path and glob observations, not an executed CLI parse, dry run or typecheck. The current dedicated `figma:shadcn:*` commands cannot be treated as verifying all 24 files. Do not publish a full batch until the split and actual mapping output have been reconciled.

The engineering plan should review a suffix-based recursive split:

- Dedicated Foundation configuration: include `packages/ui/src/**/*.shadcn.figma.ts`.
- Custom configuration: include `packages/ui/src/**/*.figma.ts`, exclude `packages/ui/src/**/*.shadcn.figma.ts`.
- Foundation TypeScript project: include `../../src/**/*.shadcn.figma.ts`.

This is the recommended configuration correction, **not an applied change**. Preserve existing labels, stable mapping IDs, helper imports and correct live connections. Confirm the actual CLI version, resolved file sets, source metadata, valid import paths and unique node/React-label combinations. Keep the two configuration scopes disjoint and avoid moving mapping files back into `core` solely to satisfy the old glob. Reconcile any current local changes before applying the proposed patterns.

## Verify and preview

Run these commands from the repository root with the prescribed Node/pnpm versions and installed dependencies (`pnpm install --frozen-lockfile`). The root scripts below exist at the inspected revision. First resolve the configuration gap so their results cover the intended Foundation scope.

| Command | Behavior |
| --- | --- |
| `pnpm figma:shadcn:parse` | Parses and bundles selected templates locally as JSON without a Figma token. Use `--outFile` to save JSON outside the repository. |
| `pnpm exec tsc --project packages/ui/code-connect/shadcn` | Checks the selected templates against Figma's TypeScript API; does not by itself prove every emitted JSX example is valid. |
| `pnpm figma:shadcn:preview` | Uses the Figma API to render selected snippets without publishing. Check installed CLI help for path, `--inspect` and `--unique` options. |
| `pnpm figma:shadcn:check` | Runs Figma validation with `publish --dry-run`. Requires `FIGMA_ACCESS_TOKEN`. |
| `pnpm figma:shadcn:publish` | Uploads the selected mappings only after explicit authorization and validation. |

Also verify the custom configuration with equivalent parse and dry-run commands, after confirming the installed CLI supports the flags:

```sh
pnpm exec figma connect parse --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm exec figma connect publish --dry-run --config figma.config.json --skip-update-check --exit-on-unreadable-files
```

Authenticated operations require an eligible Figma account, token scope and file access. Check the current [Code Connect requirements](https://developers.figma.com/docs/code-connect/) and [CLI reference](https://developers.figma.com/docs/code-connect/cli-reference/) for seat, plan, library and framework limits. Never store or print credentials in a plan, source file, log or shell history. Parse success does not prove publication, account access or Dev Mode rendering. Inspect representative rendered snippets against real React props and existing Storybook examples; record read-back and publication separately. Do not publish or unpublish without explicit authorization.

### Existing template limitations to revalidate

The earlier review found that Slider and Progress have no exposed numeric properties, so their examples used values sampled from the track fill. Avatar accepted an application image URL because its Figma fill did not expose a public source URL. The approved Tab, Select and Menubar nodes represented portions of interactions; their snippets included the owning React composition. Recheck these property and layer assumptions after the latest UI changes. Do not fabricate unavailable properties, equate a static state with an interaction, or replace a meaningful compound mapping with a standalone snippet that cannot work.

## Add a mapping after review

1. Inspect the canonical native main component or component set, its property definitions and named child layers. Match its visual contract to the current source, actual public `@shared/ui` export, supported states and Storybook examples.
2. If the installed CLI supports scaffolding, use `pnpm exec figma connect create "$FIGMA_NODE_URL" --config figma.shadcn.config.json --outDir "$(mktemp -d)"` with an eligible token. Keep scaffolds outside configured source globs until reviewed.
3. Fill in correct source metadata, a unique and stable `shadcn-foundation-` ID, dynamic JSX and imports. Save the reviewed `.shadcn.figma.ts` template beside the owning React source, not automatically in `src/core`. Verify helper import paths from the actual directory and the two-config ownership boundary.
4. Confirm no duplicate target/label records, then parse, typecheck, preview and dry-run the intended files. Exercise meaningful prop and nested-content combinations and validate emitted React usage. Add the source/mapping disposition to the [coverage ledger](../../.agents/plans/2026-12-06-figma-ui-coverage-audit.json). Publish only when explicitly authorized; read back the Dev Mode snippet for representative variants.

Do not create a new Figma master, map a page screenshot, or duplicate an already valid mapping to increase coverage. A compound element, token specimen, nested instance, vendor asset or technical helper may be intentionally excluded; record that disposition rather than force a mapping.

## Historical 17 Foundation review candidates

The following node IDs and questions are retained from the previous mapping review. They are discovery evidence, not a verified list of 17 currently unmapped assets. Resolve live node status, canonical ownership, actual component APIs and existing mappings before assigning new work. Only eligible reusable masters require independent Code Connect records.

| Figma component | Node ID | Review needed |
| --- | --- | --- |
| [menu item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-6163) | `4:6163` | Map item states and shortcuts in each owning menu. |
| [menu section title](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-6348) | `4:6348` | Verify static label and heading semantics. |
| [menubar item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=8-314) | `8:314` | Confirm trigger semantics and the selected state. |
| [navigation menu item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=13-551) | `13:551` | Review trigger versus link rendering. |
| [navigation menu content item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=13-566) | `13:566` | Compare item layout and link contract. |
| [navigation menu content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=13-714) | `13:714` | Confirm popover versus viewport structure. |
| [section items](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=2-257) | `2:257` | Review group, separator and heading variants. |
| [tab item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=6-205) | `6:205` | Verify selected-state ownership within Tabs. |
| [tabs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=6-212) | `6:212` | Review how TabsList is consumed by the Tabs mapping. |
| [tab card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=6-420) | `6:420` | Verify panel content and parent value. |
| [poster](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=13-575) | `13:575` | Identify the owning media or card API. |
| [scroll list item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=20-1059) | `20:1059` | Decide whether this is a standalone list item or inline markup. |
| [table item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=21-1363) | `21:1363` | Check header versus body-cell semantics. |
| [palette](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=21-1168) | `21:1168` | Decide whether palette is a token specimen or a component. |
| [select options](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=13-2034) | `13:2034` | Review grouping, disabled options and value semantics. |
| [menubar and content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=13-443) | `13:443` | Review the full menu composition and trigger behavior. |
| [navigation menu and content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=13-788) | `13:788` | Review the full navigation composition and viewport behavior. |

## Evidence and limits

The December 7 documentation update inspected the committed repository tree, mapping configurations, TypeScript include pattern, package manifests and representative mapping source. It did not run the CLI, typecheck, Storybook, live Figma mapping read-back or publication. Configuration/source changes and all runtime checks remain with the engineering master plan; revalidate the selected local checkout before modifying files.
