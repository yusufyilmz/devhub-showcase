# Component and implementation checks

Use only the sections needed for the requested claim. Follow the host's audit and verification commands when defined. Keep one record per family.

## Reuse and ownership

Trace the visible surface from a real screen or fixture into its owner. Compare public exports, props, defaults, slots, supported combinations and consumers with the approved component. A wrapper can own spacing while a nested component owns elevation. Confirm the actual import and style owner before proposing a fix.

Classify the smallest fit as reuse, compose, extend shared or product-specific. Keep distinct semantic roles separate even if they look alike. For sections, verify supported layouts and content against the actual renderer, schema and editable fields. Distinguish renderable options from proposals.

## Visual and behavioral evidence

- Compare representative states in isolation and in context using the same content, width, theme and inputs. Exercise relevant loading, empty, error, permission and recovery paths. Preserve entered values and distinguish simulated outcomes from confirmed results.
- Trace semantic roles through aliases, units, inherited settings and computed styles. Check theme, density, typography, geometry, elevation and decoration independently. Inspect complete effect stacks, masks, gradients and opacity. Check that overrides stay local. Report the smallest missing role before changing foundations.
- Check keyboard navigation, focus return, accessible names, non-color cues, zoom, touch and reduced motion where applicable. Verify animations by observing triggers, timing, interruption and completion. Static artwork cannot establish these behaviors.
- For code changes, reproduce the issue in the host's fixture or test, make the scoped change and rerun required checks. Compare matched renders and exercise a real consumer. For mapping work, verify the canonical target and sample output for default and non-default properties. Keep local mappings, remote associations and inspected developer output separate.

## Handoff

For each material finding, give the target, expected and observed behavior, impact, owner, proposed or applied fix and exact recheck. Attach only relevant evidence. Separate visual approval, native integrity, source correspondence, runtime results and published mappings. A missing integration is a limitation only for claims that need it.

For a batch, compare the same IDs and layers before and after. Count each finding once. Use zero only for a verified absence. Keep unresolved work open and avoid duplicating a project backlog.
