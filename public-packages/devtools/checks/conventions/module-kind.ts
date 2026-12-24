import type { parse } from "@babel/parser";

import { hookName } from "./check.ts";

type Program = ReturnType<typeof parse>["program"];
type VariableDeclarator = Extract<
  Program["body"][number],
  { type: "VariableDeclaration" }
>["declarations"][number];
export type ModuleKind = "component" | "hook" | "module";

function declaresComponent(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  if (Array.isArray(value)) return value.some(declaresComponent);
  const node = value as Record<string, unknown>;
  const id = node.id as { name?: string } | undefined;
  if (id?.name && /^[A-Z]/.test(id.name)) {
    const init = node.init as
      | { type?: string; callee?: { name?: string; property?: { name?: string } } }
      | undefined;
    const callee = init?.callee?.name ?? init?.callee?.property?.name;
    if (
      node.type === "FunctionDeclaration" ||
      (node.type === "VariableDeclarator" &&
        (init?.type === "ArrowFunctionExpression" ||
          init?.type === "FunctionExpression" ||
          ["memo", "forwardRef", "createLucideIcon"].includes(callee ?? "")))
    )
      return true;
  }
  return Object.entries(node).some(([key, child]) => key !== "loc" && declaresComponent(child));
}

/** True for each exported runtime value that is a hook function. Type exports are ignored. */
function exportedHooks(program: Program): boolean[] {
  const local = new Set<string>();
  // A hook built by a factory, such as Zustand's create(), belongs to its store module.
  const isHook = (item: VariableDeclarator) =>
    item.id.type === "Identifier" &&
    hookName.test(item.id.name) &&
    (item.init?.type === "ArrowFunctionExpression" || item.init?.type === "FunctionExpression");
  for (const statement of program.body) {
    if (statement.type === "FunctionDeclaration" && statement.id) local.add(statement.id.name);
    if (statement.type === "VariableDeclaration")
      for (const item of statement.declarations)
        if (item.id.type === "Identifier" && isHook(item)) local.add(item.id.name);
  }
  const isLocalHook = (name: string) => hookName.test(name) && local.has(name);
  return program.body.flatMap((statement) => {
    if (statement.type === "ExportAllDeclaration")
      return statement.exportKind === "type" ? [] : [false];
    if (statement.type === "ExportDefaultDeclaration") {
      const value = statement.declaration;
      if (value.type === "Identifier") return [isLocalHook(value.name)];
      return [value.type === "FunctionDeclaration" && hookName.test(value.id?.name ?? "")];
    }
    if (statement.type !== "ExportNamedDeclaration" || statement.exportKind === "type") return [];
    const { declaration } = statement;
    if (declaration?.type === "VariableDeclaration") return declaration.declarations.map(isHook);
    if (declaration)
      return [
        declaration.type === "FunctionDeclaration" && hookName.test(declaration.id?.name ?? ""),
      ];
    return statement.specifiers.flatMap((item) => {
      if (item.type !== "ExportSpecifier") return [false];
      return item.exportKind === "type"
        ? []
        : [!statement.source && item.local.type === "Identifier" && isLocalHook(item.local.name)];
    });
  });
}

/** A hook file exports only hooks. A store or context that also exports a hook is a module. */
export function moduleKind(program: Program, file: string): ModuleKind {
  if (/\.[jt]sx$/.test(file) && declaresComponent(program)) return "component";
  const exported = exportedHooks(program);
  return exported.length > 0 && exported.every(Boolean) ? "hook" : "module";
}
