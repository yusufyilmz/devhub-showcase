/** The plain-text site index described at https://llmstxt.org, served as /llms.txt. */
export type LlmsText = {
  sections: {
    links: { description?: string; title: string; url: string }[];
    title: string;
  }[];
  summary?: string;
  title: string;
};

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

export function createLlmsText({ sections, summary, title }: LlmsText) {
  const lists = sections
    .filter(({ links }) => links.length)
    .map((section) => {
      const links = section.links.map(({ description, title: name, url }) => {
        const note = description ? `: ${oneLine(description)}` : "";
        return `- [${oneLine(name).replaceAll("]", "\\]")}](${url})${note}`;
      });
      return `## ${oneLine(section.title)}\n\n${links.join("\n")}`;
    });
  const intro = [`# ${oneLine(title)}`, ...(summary ? [`> ${oneLine(summary)}`] : [])];
  return `${[...intro, ...lists].join("\n\n")}\n`;
}
