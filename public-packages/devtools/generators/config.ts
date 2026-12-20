import type { PlopTypes } from "@turbo/gen";

import { settings } from "../shared/settings.ts";

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  const {
    packageDirectory = "packages",
    componentDirectory = "src/components",
    scope = "",
    devToolsVersion = "",
  } = settings.generators ?? {};
  plop.setHelper("packagePrefix", () => (scope ? `${scope}/` : ""));
  plop.setHelper("devToolsVersion", () => devToolsVersion);
  plop.setGenerator("create-package", {
    actions: [
      {
        path: `${packageDirectory}/{{dashCase packageName}}/package.json`,
        templateFile: "templates/package/package.json.hbs",
        type: "add",
      },
      {
        path: `${packageDirectory}/{{dashCase packageName}}/turbo.json`,
        templateFile: "templates/package/turbo.json.hbs",
        type: "add",
      },
      {
        path: `${packageDirectory}/{{dashCase packageName}}/tsconfig.json`,
        templateFile: "templates/package/tsconfig.json.hbs",
        type: "add",
      },
      {
        path: `${packageDirectory}/{{dashCase packageName}}/src/index.ts`,
        templateFile: "templates/package/index.ts.hbs",
        type: "add",
      },
      {
        path: `${packageDirectory}/{{dashCase packageName}}/tsdown.config.ts`,
        templateFile: "templates/package/tsdown.config.ts.hbs",
        type: "add",
      },
      {
        path: `${packageDirectory}/{{dashCase packageName}}/README.md`,
        templateFile: "templates/package/README.md.hbs",
        type: "add",
      },
    ],
    description: "Generates a new package in the monorepo",
    prompts: [
      {
        message: "What is the name of your package?",
        name: "packageName",
        type: "input",
      },
    ],
  });
  plop.setGenerator("create-component", {
    actions: [
      {
        path: `${componentDirectory}/{{kebabCase name}}.tsx`,
        templateFile: "templates/component/component.hbs",
        type: "add",
      },
      {
        path: `${componentDirectory}/index.ts`,
        template: "export * from './{{kebabCase name}}'",
        type: "append",
      },
    ],
    description: "Adds a new react component",
    prompts: [
      {
        message: "What is the name of the component?",
        name: "name",
        type: "input",
      },
    ],
  });
}
