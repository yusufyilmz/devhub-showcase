import {
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import type { PageForgeAsset, PageForgePageDraft } from "@internal/types/page";

import { pageEditor } from "../../document/pages/editor";
import type { SectionCommand } from "../../document/sections/command-schema";
import { applySectionCommands } from "../../document/sections/commands";
import { isComposedSection } from "../../document/sections/copy-fields";
import { InlineImagePicker } from "./InlineImagePicker";
import type { InlineAnchor } from "./InlinePopover";
import { InlineTextEditor } from "./InlineTextEditor";
import { type InlineTarget, markInlineTargets } from "./inline-editing";

type PageSection = PageForgePageDraft["sections"][number];

type Options = {
  enabled: boolean;
  busy: boolean;
  /** The full preview shows the page as visitors see it. */
  full: boolean;
  root: RefObject<HTMLElement | null>;
  assets: readonly PageForgeAsset[];
  assetUrl: (id: string) => string;
  page: PageForgePageDraft;
  /** Unfinished section edits, which the canvas draws instead of the page. */
  live?: PageForgePageDraft;
  /** While a section is open, only its content changes, inside that section's own history. */
  editing?: PageSection;
  preview: (section: PageSection) => void;
  change: (update: (draft: PageForgePageDraft) => void) => void;
  fail: () => void;
};

/** Click or press Enter on canvas text or a photo to change it. */
export function useInlineEditing(options: Options) {
  const { root, page, live, editing, preview, change, fail, assetUrl } = options;
  const enabled = options.enabled && !options.busy && !options.full;
  const [open, setOpen] = useState<InlineTarget & { anchor: InlineAnchor }>();
  const targets = useRef<InlineTarget[]>([]);
  const returnTo = useRef<HTMLElement>(undefined);

  // The renderer redraws the content, so the marks are renewed after every render.
  useLayoutEffect(() => {
    if (!enabled || !root.current) return;
    const shown = (live ?? page).sections.filter((item) => !editing || item.id === editing.id);
    const marked = markInlineTargets(root.current, shown, assetUrl);
    targets.current = marked.targets;
    return () => {
      targets.current = [];
      marked.clear();
    };
  });

  useEffect(() => {
    if (open) {
      returnTo.current = open.element;
      return;
    }
    const element = returnTo.current;
    if (!element) return;
    // The popover releases focus after it unmounts, so restore it on the next task.
    const timer = setTimeout(() => {
      returnTo.current = undefined;
      if (element.isConnected && document.activeElement === document.body)
        element.focus({ preventScroll: true });
    });
    return () => clearTimeout(timer);
  }, [open]);

  function apply(sectionId: string, command: SectionCommand) {
    try {
      if (editing) {
        if (isComposedSection(editing)) preview(applySectionCommands(editing, [command]));
        return;
      }
      change((draft) => {
        const section = draft.sections.find((item) => item.id === sectionId);
        if (section && isComposedSection(section))
          pageEditor.updateSection(draft, applySectionCommands(section, [command]));
      });
    } catch {
      fail();
    }
  }

  function start(event: MouseEvent | KeyboardEvent) {
    const element =
      event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-inline-target]")
        : null;
    const target = element && targets.current[Number(element.dataset.inlineTarget)];
    if (!target) return false;
    // Keeps a link or button around the content from also acting on this click.
    event.preventDefault();
    event.stopPropagation();
    setOpen({ ...target, anchor: target.element.getBoundingClientRect() });
    return true;
  }

  function panel() {
    if (!enabled || !open) return null;
    const { anchor, sectionId } = open;
    const close = () => setOpen(undefined);
    if (open.kind === "image") {
      const { image } = open;
      return (
        <InlineImagePicker
          anchor={anchor}
          assets={options.assets}
          assetUrl={assetUrl}
          choose={(asset) => apply(sectionId, image.command(asset))}
          close={close}
          current={image.assetId}
        />
      );
    }
    const { field } = open;
    return (
      <InlineTextEditor
        anchor={anchor}
        apply={(value) => apply(sectionId, field.command(value))}
        close={close}
        field={field}
        key={`${sectionId}:${field.label}:${field.value}`}
      />
    );
  }

  return {
    editor: panel(),
    onClick: start,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === "Enter" && !event.nativeEvent.isComposing) start(event);
    },
  };
}
