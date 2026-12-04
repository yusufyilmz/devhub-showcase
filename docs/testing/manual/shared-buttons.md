# Shared buttons

Run `pnpm --filter storybook-app storybook` from the repository root. Use the Storybook fixtures with no account or external service required.

`@shared/ui/button` provides the shared button and its named presets. Use `loading` for the pending label and spinner, `fullWidth` for the available width, and `colorScheme` with the default, outline, secondary or ghost variant. When a slotted action starts loading, the shared button renders a disabled pending control until the original child can be used again.

| Story | Action | Expected result | Manual evidence |
| --- | --- | --- | --- |
| [Button](http://127.0.0.1:6006/?path=/story/ui-buttons-button--outline) | Focus the outline button, then open the Loading and Semantic And Full Width stories. | The outline has a visible keyboard focus ring. Loading shows an inactive control with a spinner. The danger action fills the fixture container. | Not run |
| [Action Button](http://127.0.0.1:6006/?path=/story/ui-buttons-action-button--link) | Activate Link, then open Loading Link and attempt activation. | Link targets the fixture fragment. The pending link has no destination and does not activate. | Not run |
| [Download CV Button](http://127.0.0.1:6006/?path=/story/ui-buttons-download-cv-button--default) | Inspect the link attributes. | The target is `/cv.pdf` and the filename hint is `Yusuf_Yilmaz_CV.pdf`. | Not run |
| [Go Back Button](http://127.0.0.1:6006/?path=/story/ui-buttons-go-back-button--with-home-action) | Tab through both actions and inspect their labels. | Go back and Go to home are separate keyboard-focusable actions. | Not run |
