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
      from: { path: "^public-packages/" },
      name: "no-shared-importing-internal",
      severity: "error",
      to: { path: "^(packages|tools|@internal)/" },
    },
    {
      comment: "Services must be usable independently of the Studio workspaces.",
      from: { path: "^public-packages/services/src/" },
      name: "no-service-private-imports",
      severity: "error",
      to: { path: "^public-packages/(?!services/)" },
    },
    {
      comment: "Shared UI accepts routes and translated labels from its host.",
      // The test config may use the shared devtools Vitest configs.
      from: { path: "^public-packages/ui/", pathNot: "^public-packages/ui/vitest\\.config\\.mts$" },
      name: "no-ui-workspace-imports",
      severity: "error",
      to: {
        path: "^public-packages/(?!ui/)",
      },
    },
    {
      comment: "The CLI must install without private workspaces.",
      from: { path: "^public-packages/devtools/" },
      name: "no-cli-workspace-imports",
      severity: "error",
      to: { path: "^public-packages/(?!devtools/)" },
    },
    {
      comment: "The section builder runs on both client and server with no UI or service bindings.",
      from: { path: "^packages/pageforge/src/(?!editor/|renderer/)" },
      name: "pageforge-shared-contracts-only",
      severity: "error",
      to: {
        path: "^(packages/(?!pageforge/src/(?!editor/|renderer/)|types/)|public-packages/ui/)",
      },
    },
    {
      comment: "Document rules stay independent of the designs. Only a starting layout reads them.",
      from: {
        path: "^packages/pageforge/src/document/",
        pathNot: "\\.test\\.tsx?$|/pages/starting-layout\\.ts$",
      },
      name: "pageforge-document-without-catalog",
      severity: "error",
      to: { path: "^packages/pageforge/src/catalog/" },
    },
    {
      comment: "The renderer also draws public pages, so it never loads an editor. Stories may.",
      from: { path: "^packages/pageforge/src/renderer/", pathNot: "\\.stories\\.tsx$" },
      name: "pageforge-renderer-without-editor",
      severity: "error",
      to: { path: "^packages/(?!pageforge/src/(?!editor/)|types/|config/)" },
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
