# 03.14 · Assistant & Chat

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6770) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Assistant Conversation

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-6391) · `packages/ui/src/sections/assistant-and-chat/assistant-conversation/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Assistant Conversation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1021-4913) | Variant set | [AssistantConversation.figma.ts](../../../packages/ui/src/sections/assistant-and-chat/assistant-conversation/AssistantConversation.figma.ts) | Verified (4 snippets) |

### Chat Welcome

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1457) · `packages/ui/src/sections/assistant-and-chat/chat-welcome/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Chat Welcome](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1672) | Variant set | [ChatWelcome.figma.ts](../../../packages/ui/src/sections/assistant-and-chat/chat-welcome/ChatWelcome.figma.ts) | Verified (4 snippets) |

### AI Prompt Starter

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1459) · `packages/ui/src/sections/assistant-and-chat/ai-prompt-starter/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / AI Prompt Starter](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1673) | Variant set | [AIPromptStarter.figma.ts](../../../packages/ui/src/sections/assistant-and-chat/ai-prompt-starter/AIPromptStarter.figma.ts) | Verified (2 snippets) |

## Execution checklist

- [ ] **C14.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C14.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C14.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C14.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
