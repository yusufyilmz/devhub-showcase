---
"@mystudio/devtools": minor
---

Add `devtools testing transform-mocks`, which rewrites `vi.mock("path")` to `vi.mock(import("path"))` so that a moved module fails the typecheck.
