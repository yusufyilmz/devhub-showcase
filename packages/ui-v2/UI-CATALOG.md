# UI v2 component catalog

Add one row per public component in the same change as its export. Group rows by category and sort by component name within each category. Use the same display names in the catalog and Storybook. See the [UI v2 conventions](../../docs/conventions.md#packagesui-v2--ui-v2-components) for folder layout, exports, and stories.

Link to the component entry point in Source and the default story in Storybook. Link Figma directly to the approved main component or component set and use `Pending` until that node exists. Use one sentence for the description that tells readers when to use the component.

## Entry template

```markdown
## Category name

| Component | Description | Import | Source | Storybook | Figma |
| --- | --- | --- | --- | --- | --- |
| Component name | When to use this component. | `@shared/ui-v2/name` | [Entry](src/category/name/index.ts) | [Default](storybook-url) | Pending |
```
