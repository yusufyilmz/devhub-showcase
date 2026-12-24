# Build from Figma

1. **Pin the target.** File, node IDs, variants and states. Follow the selection to its main component. Load `figma:figma-design-to-code` before reading the design.
2. **Read the values.** Fill the Figma columns of the [property sheet](../../design-review/references/property-sheet.md) from node data and variable definitions, for every variant and state. For many layers run `node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --effects "<page or family>"` and execute its output with `use_figma`. See the [extractor guide](../../../../public-packages/devtools/mystudio/design-library/design-library.md#run-a-category-check). Generated code from Figma is a starting point, not the values.
3. **Map each value** to a token or recipe using [tokens and effects in code](../../../../DESIGN.md#tokens-and-effects-in-code), [spacing conversions](../../../../DESIGN.md#spacing-conversions) and [effect recipes](../../../../DESIGN.md#effects-and-motion-variables). Mark gaps Missing token.
4. **Reuse check.** Compare the public exports, props, slots and states with the design. Reuse, compose, extend shared or keep product specific.
5. **Build.** Follow the [Storybook prerequisites](../../../../AGENTS.md#storybook): `component-docs` and `write-stories` before editing. Write a story for every state on the sheet. Shared parts go in the UI package, product data and routes stay in the app.
6. **Measure.** In the browser read computed styles for each layer and state, including pseudo-elements, and fill the rendered column. Trigger hover, focus and open states. Compare lists of shadows layer by layer.
7. **Check settings.** Light, Dark and one other theme, then shadow strength, radius and density. A hard coded value shows up here. [Visual verification](../../../../DESIGN.md#visual-verification-and-checks)
8. **Look.** Compare renders at the same content and width, desktop and narrow. Then run the [rendered review](../../repo-ui/references/rendered-review.md). Matching Figma is not enough: long text, missing images, states and the next step often are not in the design. Report a weak design, do not redesign it in code.
9. **Test.** Run the affected tests, typecheck and story tests from [repository rules](../../../../AGENTS.md#verification-gates).
10. **Connect.** Follow [Code Connect](code-connect.md).
