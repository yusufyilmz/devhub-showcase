import { useEffect, useRef, useState } from "react";

import { chatStorage, type VisitorMessage } from "@internal/runtime/storage";

export function useVisitorChat(
  key: string,
  send: (
    text: string,
    session: string,
    signal: AbortSignal,
    onDelta: (delta: string) => void,
  ) => Promise<string>,
  unavailable: string,
) {
  const [messages, setMessages] = useState<VisitorMessage[]>([]);
  const [partial, setPartial] = useState("");
  const [question, setDraft] = useState("");
  const [session, setSession] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    setMessages(chatStorage.readVisitor(key));
    setSession(crypto.randomUUID());
    return () => {
      const active = request.current;
      request.current = null;
      active?.abort();
    };
  }, [key]);

  useEffect(() => {
    if (session) chatStorage.writeVisitor(key, messages);
  }, [key, messages, session]);

  function setQuestion(value: string) {
    setError("");
    setDraft(value);
  }

  async function submit(retryText?: string) {
    const text = retryText ?? question.trim();
    if (request.current || !session || !text) return;
    const controller = new AbortController();
    request.current = controller;
    setQuestion("");
    setPending(true);
    if (!retryText) {
      const outgoing = { id: crypto.randomUUID(), role: "user", text } as const;
      setMessages((previous) => [...previous.slice(-19), outgoing]);
    }
    try {
      const answer = await send(text, session, controller.signal, (delta) => {
        if (!controller.signal.aborted) setPartial((current) => current + delta);
      });
      controller.signal.throwIfAborted();
      const incoming = { id: crypto.randomUUID(), role: "assistant", text: answer } as const;
      setMessages((previous) => [...previous.slice(-19), incoming]);
    } catch {
      if (!controller.signal.aborted) setError(unavailable);
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPartial("");
        setPending(false);
      }
    }
  }

  function stop() {
    request.current?.abort();
    request.current = null;
    setPartial("");
    setPending(false);
  }

  function reset() {
    stop();
    setMessages([]);
    setQuestion("");
  }
  const last = messages.at(-1);
  return {
    error,
    messages: partial
      ? [...messages, { id: "pending-answer", role: "assistant" as const, text: partial }]
      : messages,
    pending,
    question,
    ready: Boolean(session),
    reset,
    retry: error && last?.role === "user" ? () => submit(last.text) : undefined,
    setQuestion,
    stop,
    submit: () => submit(),
  };
}
