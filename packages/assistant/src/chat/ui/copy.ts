import { getMessages, type Locale } from "@internal/config/i18n";
import type { ChatStarterIcon } from "@mydevstudio/ui/chat-starter";
import type { ChatStarter } from "@mydevstudio/ui/chat-window";

/** Icons stay in code; titles, details and prompts come from the `chat.chatWindow` catalog. */
const starterIcons: readonly ChatStarterIcon[] = ["pen", "lines", "layout"];
const visitorStarterIcons: readonly ChatStarterIcon[] = ["layout", "lines", "pen"];

/** Chat window copy for the Studio assistant or a visitor's portfolio assistant. */
export function chatWindowCopy(locale: Locale = "en", visitor = false) {
  const { chatWindow } = getMessages(locale).chat;
  const copy = visitor ? chatWindow.visitor : chatWindow.studio;
  const icons = visitor ? visitorStarterIcons : starterIcons;
  const starters: ChatStarter[] = copy.starters.map((starter, index) => ({
    ...starter,
    icon: icons[index] ?? "pen",
  }));
  return {
    ...copy,
    enterToSend: chatWindow.enterToSend,
    newChat: chatWindow.newChat,
    starters,
  };
}
