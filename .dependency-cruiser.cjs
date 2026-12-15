module.exports = {
  forbidden: [
    {
      comment: "Shared types must not import configuration.",
      from: { path: "^packages/types/" },
      name: "no-types-importing-config",
      severity: "error",
      to: { path: "^packages/config/" },
    },
    {
      comment: "Call @shared/lib services for data access.",
      from: { pathNot: "^packages/lib/" },
      name: "no-lib-persistence-imports",
      severity: "error",
      to: { path: "^packages/lib/src/(db|repositories|cache)/" },
    },
    {
      comment: "UI v2 builds on theme, config and generic helpers, never on v1 or domain code.",
      from: { path: "^packages/ui/" },
      name: "no-ui-importing-v1-or-domain",
      severity: "error",
      to: {
        path: "^packages/(ui|lib|pageforge|assistant|trello|billing|auth|notifications)/",
      },
    },
    {
      comment: "The section builder runs on both client and server with no UI or service bindings.",
      from: { path: "^packages/pageforge/src/(?!editor/)" },
      name: "pageforge-shared-contracts-only",
      severity: "error",
      to: { path: "^packages/(?!pageforge/src/(?!editor/)|types/)" },
    },
    {
      comment: "PageForge editors use the current design system and portable page contracts.",
      from: { path: "^packages/pageforge/src/editor/" },
      name: "pageforge-editor-imports",
      severity: "error",
      to: { path: "^packages/(?!pageforge/src/|types/|ui/|config/|i18n/)" },
    },
    {
      comment: "Shared packages must not depend on applications.",
      from: { path: "^packages/" },
      name: "no-packages-importing-apps",
      severity: "error",
      to: { path: "^apps/" },
    },
  ],
  options: {
    doNotFollow: {
      path: "node_modules",
    },
  },
};
