# Figma craft

## Inspect

Confirm the file, page and node from the live file, not from an old link. Start at the visible instance, follow it to its main component, set, page and library. List variants, properties, swaps, slots and nested instances. Check truncated output and excluded pages before counting. Exclude archives and test frames from usage counts.

For many layers use the [bounded extractor](../../../../public-packages/devtools/mystudio/design-library/design-library.md#run-a-category-check).

## Build

- Search the library by purpose before making anything. Reuse, then compose, then add a variant, then create.
- Use semantic variables and text and effect styles. A matching colour can still be the wrong token.
- A missing value is a foundation gap. Check existing collections and code first, then add the smallest semantic variable with scopes, modes and WEB syntax when allowed.
- Use Auto Layout for content with deliberate hug, fill and fixed sizing. Layered artwork may be positioned.
- Keep editable text, icon instances and exposed properties. Prefer a boolean, text, swap or slot to multiplying variants.
- Name layers by role. Remove scratch layers.
- Cover only states the component really has. Do not invent behavior the product lacks.
- Keep sample data and prototype-only states separate from production masters.

## Verify

Read back identities, bindings, properties, nested instances and reactions. Compare renders at the same content, size, state and theme. Check a real consumer, local overrides, long labels, missing optional content, focus and clipped effects. Structure and appearance are separate results.
