const figmaFile = "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio";
export const repository = "https://github.com/yusufyilmz/mystudio";
export const figmaNode = (id: string) => `${figmaFile}?node-id=${id.replace(":", "-")}`;

export const storyHref = (id: string) => `./?path=/story/${id}`;
