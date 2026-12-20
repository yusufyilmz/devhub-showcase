const defaults = require("../../checks/configs/.dependency-cruiser.cjs");

module.exports = {
  ...defaults,
  forbidden: [
    ...defaults.forbidden,
    {
      comment: "Shared types must not import configuration.",
      from: { path: "^packages/types/" },
      name: "no-types-importing-config",
      severity: "error",
      to: { path: "^packages/config/" },
    },
    {
      comment: "Call @internal/lib services for data access.",
      from: { pathNot: "^packages/lib/" },
      name: "no-lib-persistence-imports",
      severity: "error",
      to: { path: "^packages/lib/src/(db|repositories)/" },
    },
    {
      comment: "All shared workspaces must be independent of internal packages and tools.",
      from: { path: "^shared/" },
      name: "no-shared-importing-internal",
      severity: "error",
      to: { path: "^(packages|tools|@internal)/" },
    },
    {
      comment: "Services must be usable independently of the Studio workspaces.",
      from: { path: "^shared/services/src/" },
      name: "no-service-private-imports",
      severity: "error",
      to: { path: "^shared/(?!services/)" },
    },
    {
      comment: "Shared UI accepts routes and translated labels from its host.",
      from: { path: "^shared/ui/" },
      name: "no-ui-workspace-imports",
      severity: "error",
      to: {
        path: "^shared/(?!ui/)",
      },
    },
    {
      comment: "The CLI must install without private workspaces.",
      from: { path: "^shared/dev-tools/" },
      name: "no-cli-workspace-imports",
      severity: "error",
      to: { path: "^shared/(?!dev-tools/)" },
    },
    {
      comment: "The section builder runs on both client and server with no UI or service bindings.",
      from: { path: "^packages/pageforge/src/(?!editor/)" },
      name: "pageforge-shared-contracts-only",
      severity: "error",
      to: { path: "^(packages/(?!pageforge/src/(?!editor/)|types/)|shared/ui/)" },
    },
    {
      comment: "PageForge editors use the current design system and portable page contracts.",
      from: { path: "^packages/pageforge/src/editor/" },
      name: "pageforge-editor-imports",
      severity: "error",
      to: { path: "^packages/(?!pageforge/src/|types/|config/)" },
    },
  ],
};
