# Library organization and reuse

## Reuse before new

- Count by component family, not by screenshot or instance. Mark each reuse, revise, compose, new, retire, reference or blocked.
- Search the whole library first. A similar name does not prove a duplicate, and different names can share one contract.
- Merge families with the same contract and make content, actions and layout configurable. Keep truly different roles separate. Data, permissions and callbacks stay with the host.
- Do not detach healthy instances or rebuild primitives locally.

## Merge or move

1. Check duplicates with `node public-packages/devtools/mystudio/design-library/audit-duplicate-components.cjs`, which prints a read-only Figma script. Empty output is not proof of no duplicates.
2. List consumers and snapshot them.
3. Map each old property, default, variant, override and reaction to its new place.
4. Move original nodes so IDs and keys survive. Test one customized consumer before the rest.
5. Read back links and compare renders. Retire or delete only with a yes.

## Layout

Follow [library organization](../../../../DESIGN.md#library-organization): one category layer, component family sections, masters with their Light and Dark examples beside them and QA frames apart. Keep canvases compact without resizing the components themselves. Never delete evidence or hide open gaps.
