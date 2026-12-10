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

## Typography

| Component | Description | Import | Source | Storybook | Figma |
| --- | --- | --- | --- | --- | --- |
| ContentText | Group a title, body and optional closing paragraph. | `@shared/ui-v2/content-text` | [Entry](src/typography/content-text/index.ts) | [Default](http://localhost:6006/?path=/story/ui-v2-typography-contenttext--default) | [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2571-3437) |
| Eyebrow | Label a section with a short editorial introduction. | `@shared/ui-v2/eyebrow` | [Entry](src/typography/eyebrow/index.ts) | [Default](http://localhost:6006/?path=/story/ui-v2-typography-eyebrow--default) | [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=947-18473) |
| PageHeading | Introduce a page with responsive copy, breadcrumbs and actions. | `@shared/ui-v2/page-heading` | [Entry](src/typography/page-heading/index.ts) | [Default](http://localhost:6006/?path=/story/ui-v2-typography-pageheading--default) | [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=729-8114) |
| SectionHeading | Give a section a semantic heading with optional supporting content. | `@shared/ui-v2/section-heading` | [Entry](src/typography/section-heading/index.ts) | [Default](http://localhost:6006/?path=/story/ui-v2-typography-sectionheading--default) | [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-332) |
| Typography | Select a text role independently of its HTML element. | `@shared/ui-v2/typography` | [Entry](src/typography/typography/index.ts) | [Default](http://localhost:6006/?path=/story/ui-v2-typography-typography--default) | [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=947-18430) |

## Foundations

| Component | Description | Import | Source | Storybook | Figma |
| --- | --- | --- | --- | --- | --- |
| MotionPresence | Animate content that must also animate as it is removed. | `@shared/ui-v2/motion-presence` | [Entry](src/motion/presence/index.ts) | [Default](http://localhost:6006/?path=/story/ui-v2-foundations-motion--presence-exit) | [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2620-3634) |
| ThemeScope | Theme one preview, page or section without changing the rest. | `@shared/ui-v2/theme-scope` | [Entry](src/theme/theme-scope/index.ts) | [Default](http://localhost:6006/?path=/story/ui-v2-foundations-theme-scope--default) | Pending |
