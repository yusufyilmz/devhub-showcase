import { Fragment, type ReactNode } from "react";

import { remark } from "remark";

import { pageForgeLinkSchema } from "@internal/types/page";

type Node = ReturnType<typeof remark.parse>["children"][number];

// Only render the supported Markdown nodes. No HTML conversion, remote images,
// plugin directives or inferred links from collection entries.
function format(node: Node, depth = 0): ReactNode {
  if (depth > 16) throw new RangeError("Formatting is too deeply nested");
  const content =
    "children" in node
      ? node.children.map((child) => (
          <Fragment key={child.position?.start.offset}>{format(child, depth + 1)}</Fragment>
        ))
      : null;
  switch (node.type) {
    case "text":
      return node.value;
    case "paragraph":
      return <p>{content}</p>;
    case "heading": {
      const Title =
        node.depth === 1 ? "h3" : node.depth === 2 ? "h4" : node.depth === 3 ? "h5" : "h6";
      return <Title className="font-semibold tracking-tight">{content}</Title>;
    }
    case "list":
      return node.ordered ? (
        <ol className="grid list-decimal gap-xs ps-lg" start={node.start ?? 1}>
          {content}
        </ol>
      ) : (
        <ul className="grid list-disc gap-xs ps-lg">{content}</ul>
      );
    case "listItem":
      return <li>{content}</li>;
    case "strong":
      return <strong>{content}</strong>;
    case "emphasis":
      return <em>{content}</em>;
    case "break":
      return <br />;
    case "inlineCode":
      return <code>{node.value}</code>;
    case "code":
      return (
        <pre className="overflow-x-auto">
          <code>{node.value}</code>
        </pre>
      );
    case "blockquote":
      return (
        <blockquote className="grid gap-sm border-s-2 border-primary ps-md">{content}</blockquote>
      );
    case "image":
    case "imageReference":
      return node.alt;
    case "link": {
      const parsed = pageForgeLinkSchema.safeParse({ type: "external", url: node.url });
      if (!parsed.success || parsed.data.type !== "external" || !node.children.length)
        return content;
      return (
        <a className="underline" href={parsed.data.url}>
          {content}
        </a>
      );
    }
    case "linkReference":
      return content;
    default:
      return null;
  }
}

export function FormattedText({ body }: { body: string }) {
  // Reject large runs of nested quote markers before asking the parser to tokenize.
  if (/^(?:[ \t]*>){17}/m.test(body)) return <p className="whitespace-pre-wrap">{body}</p>;
  let blocks: ReactNode;
  try {
    blocks = remark
      .parse(body)
      .children.map((child) => (
        <Fragment key={child.position?.start.offset}>{format(child)}</Fragment>
      ));
  } catch {
    // Keep an oversized or overly nested edit recoverable as escaped text.
    return <p className="whitespace-pre-wrap">{body}</p>;
  }
  return <div className="grid min-w-0 gap-sm leading-relaxed wrap-anywhere">{blocks}</div>;
}
