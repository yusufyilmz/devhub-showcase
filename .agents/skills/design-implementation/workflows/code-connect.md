# Code Connect

Follow the repository's mapping procedure if it has one and read the active `figma.config.json`. Load `figma:figma-code-connect` for template files.

1. Confirm the target is a canonical component or set. Skip review wrappers, examples and icon glyphs, which are checked inside their consumers.
2. Look for an existing mapping next to the component. Check node ID, import, props, variants, slots and swaps against the real export.
3. If missing or wrong, add or fix it.
4. Run `pnpm exec devtools figma parse`, then `figma preview`. `devtools figma check` covers the repository checks. Compare a default and a non-default snippet.
5. Publish only with a yes: `pnpm exec devtools figma publish`.

Record local parse, authenticated dry run, published association and Dev Mode readback separately. A passing parse does not show that the mapping is live.
