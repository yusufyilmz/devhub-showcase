import { describe, expect, it } from "vitest";

import { parse } from "@babel/parser";

import { moduleKind } from "./module-kind.ts";

function kind(source: string, file = "example.ts") {
  const ast = parse(source, { plugins: ["typescript", "jsx"], sourceType: "module" });
  return moduleKind(ast.program, file);
}

describe("moduleKind", () => {
  it("treats a module that only exports hooks as a hook", () => {
    expect(kind("export type Value = string; export function useValue() {}")).toBe("hook");
    expect(kind("export const useValue = () => 1;")).toBe("hook");
    expect(kind("const useValue = () => 1; export { useValue };")).toBe("hook");
    expect(kind("function useValue() {} export default useValue;")).toBe("hook");
  });
  it("treats a hook exported beside other values as a module", () => {
    expect(kind("export const store = create(); export function useStore() {}")).toBe("module");
    expect(kind("const store = 1; const useStore = () => 1; export { store, useStore };")).toBe(
      "module",
    );
  });
  it("treats a store hook built by a factory as a module", () => {
    expect(kind("export const useThemeStore = create(() => ({}));")).toBe("module");
  });
  it("ignores hooks that are not exported", () => {
    expect(kind("function useValue() {} export function load() {}")).toBe("module");
  });
  it("treats a context without a component as a module", () => {
    expect(kind("export const ListContext = createContext(null);", "list-context.tsx")).toBe(
      "module",
    );
  });
  it("treats an icon built by createLucideIcon as a component", () => {
    expect(kind('export const GitHubIcon = createLucideIcon("github", []);', "Brand.tsx")).toBe(
      "component",
    );
  });
  it("detects components, including providers declared beside a context", () => {
    expect(kind("export const Button = memo(() => null);", "Button.tsx")).toBe("component");
    expect(
      kind(
        "const ListContext = createContext(null); export function ListProvider() { return null; }",
        "ListProvider.tsx",
      ),
    ).toBe("component");
  });
});
