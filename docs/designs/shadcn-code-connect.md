# shadcn Foundation Code Connect

The [Foundation area](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=762-10589) is part of the MyDevStudio UI page. Each of the 24 approved core templates sits beside its React source in [`packages/ui/src/core`](../../packages/ui/src/core) and uses the public `@shared/ui` entry points. The `.shadcn.figma.ts` suffix identifies the Foundation mappings. [`figma.shadcn.config.json`](../../figma.shadcn.config.json) selects only those templates. The default [`figma.config.json`](../../figma.config.json) selects the existing MyDevStudio and PageForge templates, including Button at `118:856`.

The Foundation masters for Button (`1:85`), Switch (`9:338`), Dialog (`4:329`), ScrollArea (`20:1084`) and InlineCode (`21:1344`) have implementations outside `src/core` and are outside this config.

## Verify and preview

Run these commands from the repository root after `pnpm install --frozen-lockfile`.

| Command | Behavior |
| --- | --- |
| `pnpm figma:shadcn:parse` | Parses and bundles the templates locally as JSON without a Figma token. Use `--outFile` to save the JSON outside the repository. |
| `pnpm exec tsc --project packages/ui/code-connect/shadcn` | Checks the template code against Figma's TypeScript API. |
| `pnpm figma:shadcn:preview` | Uses the Figma API to render snippets without publishing. Optionally pass a template path followed by `--inspect` or `--unique` to review properties or variant output. |
| `pnpm figma:shadcn:check` | Runs Figma validation with `publish --dry-run`. Requires `FIGMA_ACCESS_TOKEN`. |
| `pnpm figma:shadcn:publish` | Uploads only these mappings when run explicitly by an authorized maintainer. |

Authenticated commands need `FIGMA_ACCESS_TOKEN` with access to the design file and the required Code Connect scope. Publishing requires library edit access and a Dev or Full seat on an eligible plan. Professional plans support one active library and one active framework. Local parsing does not verify account access, library publication or Dev Mode rendering. See the [Code Connect requirements](https://developers.figma.com/docs/code-connect/) and [CLI reference](https://developers.figma.com/docs/code-connect/cli-reference/).

Slider and Progress contain no exposed numeric properties, so their examples use values sampled from the track fill. Avatar accepts an application image URL because the Figma image fill does not provide a public source URL. The approved Tab, Select and Menubar nodes represent part of each interaction. Their snippets include the React composition needed to exercise them.

## Add a mapping after review

1. Verify the Figma main component or component set, its property definitions and its named child layers. Match it to a component implemented in `packages/ui/src/core` and its public `@shared/ui/core/*` export.
2. To scaffold from Figma, use `pnpm exec figma connect create "$FIGMA_NODE_URL" --config figma.shadcn.config.json --outDir "$(mktemp -d)"` with an eligible token. The temporary directory keeps generated scaffolds outside the configured template glob.
3. Fill in the source metadata, a unique `shadcn-foundation-` ID, dynamic JSX and imports. Confirm rendered compound elements use the owning package API. Save the reviewed template beside its React source in `packages/ui/src/core` with a `.shadcn.figma.ts` suffix.
4. Run the local commands, then preview and dry-run with a maintainer's credentials. Review the rendered property combinations and nested content before publishing.

## 17 Foundation nodes awaiting review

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
