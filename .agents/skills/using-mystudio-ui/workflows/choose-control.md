# Choose or replace a control

Start with [the export table](../SKILL.md#choose-the-right-export) and the [UI catalog](../references/CATALOG.md).

1. Follow the public subpath in the package `exports` to its `.d.ts` file for props, and to the code beside it for defaults. Find current callers by searching the app for the import path.
2. Check the nearest adapter's element, submit behavior, accessible name, pending state, error and retry. Preserve its localized copy and handlers. Reuse an existing wrapper when it already maps these states.
3. Change the caller, its test and story together. If the API falls short, compose supported exports or report the gap. A shared API change belongs with the library owner. Keep private source imports out of callers.

Then run [the checks](../SKILL.md#verify).
