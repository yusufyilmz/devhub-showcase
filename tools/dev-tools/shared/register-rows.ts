// Match one field and its delimiter at a time. Quoted cells can contain line breaks.
export function* registerRows(content: string) {
  const field = /(?:"((?:[^"]|"")*)"|([^",\n]*))([,\n]|$)/y;
  let row: string[] = [];
  while (field.lastIndex < content.length) {
    const match = field.exec(content);
    if (!match) throw new SyntaxError("Invalid Figma register CSV");
    row.push(match[1]?.replaceAll('""', '"') ?? match[2] ?? "");
    if (match[3] !== ",") {
      yield row;
      row = [];
    }
  }
}
