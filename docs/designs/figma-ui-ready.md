# Figma UI handoff

Start with the [current Figma index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1840-903). The December 12, 2026 reset clears historical sign-offs from this page. Reuse an earlier review only when its master, dependencies and reviewed states still match.

1. Find the master ID in the [family register](figma-ledgers.md#look-up-a-record) or the [owning plan](ui-token-effect-audit.md#active-ui-plans). Check the live variants and shared dependencies.
2. Compare the [public React export](../../packages/ui/package.json) in [Storybook](http://localhost:6006/) with the same content, width, theme and state. Use [the shared audit](ui-token-effect-audit.md) for effects, motion and accessibility.
3. Update the existing family record or owning task with the master link, reviewed scope, source, story and remaining gaps. Keep design approval, browser evidence and [Code Connect status](ui-storybook-qa.md#code-connect-migration) separate.

Keep this page short. Store results with the component owner and retrieve detailed values from Figma on demand.
