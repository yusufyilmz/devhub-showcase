# Fix missing styles

1. Compare the same variant in its story and host. If the whole host is unstyled, check the root layout loads its globals and imports `@mystudio/ui/foundation.css` once. The foundation scans UI. Keep portfolio CSS optional.
2. For one missing utility check the host's relative `@source` and spell out complete class names. For a missing component rule check its own CSS import reaches the build. See `docs/styling.md` in the package.
3. Use a variant first, then token utilities and `cn` from `@mystudio/ui/cn`. Pair `bg-card text-card-foreground` or `bg-popover text-popover-foreground`. Keep focus visible. Explain any CSS exception at its owner.

Then run [the checks](../SKILL.md#verify).
