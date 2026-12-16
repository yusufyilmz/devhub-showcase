# PageForge mockups

Run `pnpm storybook` from the repository root and open **PageForge → Trials**. For the editors used in Studio, open [PageForge → Start here](http://127.0.0.1:6006/?path=/story/pageforge-start-here--start-here). The stories retain their original URLs. Use the same browser and host to resume local drafts. Page Builder and Blank Builder store separate drafts.

| Study | What to try |
| --- | --- |
| [Services](http://127.0.0.1:6006/?path=/story/storybook-services-composition--save-and-reload) | Compare inherited styling with an independent section theme and reload the composition. |
| [Section catalog](http://127.0.0.1:6006/?path=/story/ui-sections-live-section-preview-section-catalog--default) | Browse the available section examples at different widths. |
| [Playground](http://127.0.0.1:6006/?path=/story/pageforge--playground) | Split rows, drag content and change proportions. Compare [size limits](http://127.0.0.1:6006/?path=/story/pageforge--size-limits). |
| [Full editor](http://127.0.0.1:6006/?path=/story/pageforge--editor) and [simple editor](http://127.0.0.1:6006/?path=/story/pageforge--simple-editor) | Compare the side panels with fixed icons and drawers. Select text, service cards and gallery images directly. |
| [Page Builder](http://127.0.0.1:6006/?path=/story/pageforge--page-builder) and [Blank Builder](http://127.0.0.1:6006/?path=/story/pageforge--blank-builder) | Edit a section, return to its page and refresh. Compare [phone controls](http://127.0.0.1:6006/?path=/story/pageforge--page-builder-phone). |
| [Page Design](http://127.0.0.1:6006/?path=/story/pageforge--page-design) and [Section Design](http://127.0.0.1:6006/?path=/story/pageforge--section-design) | Compare theme controls and the selected item. See the [visual guide](../../../../../packages/pageforge/README.md). |
| [Page actions](http://127.0.0.1:6006/?path=/story/pageforge--page-actions) and [Section actions](http://127.0.0.1:6006/?path=/story/pageforge--section-actions) | Add content from an edge, hide and restore, delete and undo. |
| [Shared page reader](http://127.0.0.1:6006/?path=/story/pageforge--shared-page-reader) | Check the reading order of a saved example with hidden content. |

The first [divider experiment](divider.html) predates the stories. It uses the workspace version of PageForge. Run `pnpm --filter storybook-app exec vite --host 127.0.0.1 --port 5186 --strictPort` and [open the paper](http://127.0.0.1:5186/src/stories/pageforge-mockups/divider.html). Drag a border, add a column and undo.

The [manual guide](../../../../../docs/testing/manual-testing.md#pageforge-page-builder) also covers the Studio preview. Mockups use fictional content and do not publish to a site.
