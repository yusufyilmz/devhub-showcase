import fs from "node:fs";
import path from "node:path";

import { parse } from "@babel/parser";

import type { PropsSummary } from "./types.ts";

interface TypeNode {
  body?: { body?: TypeNode[] };
  end: number;
  extends?: TypeNode[];
  id?: { name?: string };
  key?: { name?: string; value?: string };
  members?: TypeNode[];
  optional?: boolean;
  start: number;
  type: string;
  typeAnnotation?: TypeNode;
  typeName?: { name?: string };
  types?: TypeNode[];
}
interface Declaration {
  node: TypeNode;
  text: string;
}

const MAX_PROPS = 40;
const MAX_TYPE_LENGTH = 48;
const SKIP = /\.(?:test|spec|stories|figma|node-test)\./;

function sourceFiles(root: string, directory: string): string[] {
  const result: string[] = [];
  const visit = (relative: string) => {
    for (const entry of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
      const file = `${relative}/${entry.name}`;
      if (entry.isDirectory() && entry.name !== "node_modules") visit(file);
      else if (entry.isFile() && /\.tsx?$/.test(entry.name) && !SKIP.test(entry.name))
        result.push(file);
    }
  };
  visit(directory);
  return result.sort();
}

function declarations(root: string, directory: string): Map<string, Declaration> {
  const found = new Map<string, Declaration>();
  for (const file of sourceFiles(root, directory)) {
    const text = fs.readFileSync(path.join(root, file), "utf8");
    let body: TypeNode[] = [];
    try {
      body = parse(text, { plugins: ["typescript", "jsx"], sourceType: "module" }).program
        .body as unknown as TypeNode[];
    } catch {
      continue;
    }
    for (const statement of body) {
      const declaration = (statement as { declaration?: TypeNode }).declaration ?? statement;
      const name = declaration.id?.name;
      if (
        name &&
        ["TSInterfaceDeclaration", "TSTypeAliasDeclaration"].includes(declaration.type) &&
        !found.has(name)
      )
        found.set(name, { node: declaration, text });
    }
  }
  return found;
}

const squash = (value: string) => value.replace(/\s+/g, " ").trim();
function shorten(value: string): string {
  const text = squash(value);
  return text.length > MAX_TYPE_LENGTH ? `${text.slice(0, MAX_TYPE_LENGTH - 1)}…` : text;
}

function member(node: TypeNode, text: string): string | undefined {
  if (node.type !== "TSPropertySignature") return undefined;
  const name = node.key?.name ?? node.key?.value;
  if (!name) return undefined;
  const annotation = node.typeAnnotation?.typeAnnotation;
  const type = annotation ? shorten(text.slice(annotation.start, annotation.end)) : "unknown";
  if (annotation?.type === "TSNeverKeyword") return undefined;
  return `${/^[\w$]+$/.test(name) ? name : JSON.stringify(name)}${node.optional ? "?" : ""}: ${type}`;
}

interface Collector {
  declared: Map<string, Declaration>;
  from: Set<string>;
  own: Map<string, string>;
  seen: Set<string>;
}

function collect(node: TypeNode, text: string, state: Collector, depth: number) {
  if (node.type === "TSTypeLiteral") {
    for (const entry of node.members ?? []) {
      const line = member(entry, text);
      const key = line?.split(/\??:/)[0];
      if (line && key && !state.own.has(key)) state.own.set(key, line);
    }
  } else if (node.type === "TSIntersectionType" || node.type === "TSUnionType") {
    for (const part of node.types ?? []) collect(part, text, state, depth);
  } else if (node.type === "TSTypeReference") reference(node, text, state, depth);
  else if (node.type !== "TSTypeOperator")
    state.from.add(shorten(text.slice(node.start, node.end)));
}

function reference(node: TypeNode, text: string, state: Collector, depth: number) {
  const name = node.typeName?.name;
  const local = name ? state.declared.get(name) : undefined;
  if (name && state.seen.has(name)) return;
  if (!name || !local || depth > 3) {
    state.from.add(shorten(text.slice(node.start, node.end)));
    return;
  }
  state.seen.add(name);
  expand(local, state, depth + 1);
}

function expand(declaration: Declaration, state: Collector, depth: number) {
  const { node, text } = declaration;
  if (node.type === "TSInterfaceDeclaration") {
    for (const entry of node.body?.body ?? []) {
      const line = member(entry, text);
      const key = line?.split(/\??:/)[0];
      if (line && key && !state.own.has(key)) state.own.set(key, line);
    }
    for (const parent of node.extends ?? [])
      state.from.add(shorten(text.slice(parent.start, parent.end)));
  } else if (node.typeAnnotation) collect(node.typeAnnotation, text, state, depth);
}

/** Reads `<Name>Props` from the symbol's own folder with a static parse. Nothing is executed. */
export function propsOf(root: string, directory: string, name: string): PropsSummary | undefined {
  const type = `${name}Props`;
  const declared = declarations(root, directory);
  const start = declared.get(type);
  if (!start) return undefined;
  const state: Collector = { declared, from: new Set(), own: new Map(), seen: new Set([type]) };
  expand(start, state, 0);
  const own = [...state.own.values()].slice(0, MAX_PROPS);
  return { from: [...state.from].sort(), own, type };
}
