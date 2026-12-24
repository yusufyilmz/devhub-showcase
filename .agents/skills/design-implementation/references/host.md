# design-implementation in this repository

- For many layers run `node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --effects "<page or family>"` and execute its output with `use_figma`. See the [extractor guide](../../../../public-packages/devtools/mystudio/design-library/design-library.md#run-a-category-check).
- `DESIGN.md` sections: [tokens and effects in code](../../../../DESIGN.md#tokens-and-effects-in-code), [spacing conversions](../../../../DESIGN.md#spacing-conversions), [effect recipes](../../../../DESIGN.md#effects-and-motion-variables), [visual verification](../../../../DESIGN.md#visual-verification-and-checks) and the [family register](../../../../DESIGN.md#look-up-a-record).
- Code Connect follows the [mapping procedure](../../../../public-packages/ui/docs/storybook.md#code-connect-migration). The root scripts `pnpm figma:parse`, `figma:preview`, `figma:check`, `figma:publish` and `figma:diff` run the `devtools figma` commands. The [release comparison guide](../../../../public-packages/devtools/README.md#figma-release-comparison) is in the devtools README.
- Public exports are listed in the [UI manifest](../../../../public-packages/ui/package.json). Shared parts go in `@mystudio/ui`.
- Storybook and test commands are in [AGENTS.md](../../../../AGENTS.md#verification-gates).
- When testing or changing this skill, use the [evaluation cases](evaluation.md).
