// Generic defaults only. Each repository adds its own boundary rules in its configs directory.
module.exports = {
  forbidden: [],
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
