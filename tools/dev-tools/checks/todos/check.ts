import { result } from "../health/result.ts";

export function todos() {
  const todos: string[] = [];
  return {
    add(file: string, text: string) {
      const lines = text.split("\n");
      for (const [index, line] of lines.entries()) {
        const code = line.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g, "");
        const marker = /(?:\/\/|\/\*+|^\s*\*)\s*(TODO|FIXME)\b/i.exec(code);
        if (marker) todos.push(`${file}:${index + 1} ${marker[1]}`);
      }
    },
    finish: () => result("todos", todos, "TODO and FIXME comment markers."),
  };
}
