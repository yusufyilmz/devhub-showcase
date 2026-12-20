module.exports = {
  forbidden: [
    {
      comment: "Shared packages must not depend on applications.",
      from: { path: "^(packages|public-packages|shared)/" },
      name: "no-packages-importing-apps",
      severity: "error",
      to: { path: "^apps/" },
    },
  ],
  options: {
    doNotFollow: {
      path: "node_modules",
    },
    // Skip generated output so the scan covers source files only.
    exclude: {
      path: "(^|/)(\\.next|\\.turbo|coverage|dist|storybook-static)/",
    },
  },
};
