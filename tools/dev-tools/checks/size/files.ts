import { result } from "../health/result.ts";

export function fileSize() {
  const large: string[] = [];
  return {
    add(file: string, text: string) {
      const count = text.split("\n").length - Number(text.endsWith("\n"));
      if (count > 500) large.push(`${file} (${count} lines)`);
    },
    finish: () => result("file-size", large, "Source files over 500 lines."),
  };
}
