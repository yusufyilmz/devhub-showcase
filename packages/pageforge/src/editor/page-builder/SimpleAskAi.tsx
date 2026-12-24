"use client";

import { useEffect, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeSectionDraft } from "@internal/types/page";
import { AssistantProposal } from "@mystudio/ui/assistant-proposal";
import { Button } from "@mystudio/ui/button";
import { SelectField, SelectItem } from "@mystudio/ui/select";
import { TextField } from "@mystudio/ui/text-field";

import { blockTexts } from "../../document/sections/copy-fields";
import type { SectionAssistant } from "../section-builder/SectionProposalReview";
import {
  type AskAiFailure,
  type AskAiField,
  type AskAiOption,
  type AskAiUndo,
  applyHeading,
  canUndo,
  collectOptions,
  textValue,
  undoText,
} from "./ask-ai";

// Three requests, one for each version. Each one is checked by the server like any section request.
const versionCount = 3;

type Notice = "applied" | "dismissed" | "failed" | "stale";

type Props = {
  assistant: SectionAssistant;
  /** The saved revision. A newer one clears any versions that are still waiting for a choice. */
  revision: number;
  section: PageForgeSectionDraft;
  /** The text to ask about. The heading when left out. */
  field?: AskAiField;
  onApply: (next: PageForgeSectionDraft) => void;
};

// Asks for each version in turn. A changed draft stops the run, because later versions would be stale too.
// Returns undefined when a newer request or choice has replaced this one.
async function requestVersions(
  assistant: SectionAssistant,
  input: {
    id: string;
    isCurrent: () => boolean;
    prompt: string;
    revision: number;
    title: string;
    description?: string;
    text?: NonNullable<Parameters<SectionAssistant["propose"]>[0]["selected"]>["text"];
  },
): Promise<(AskAiOption | AskAiFailure)[] | undefined> {
  const results: (AskAiOption | AskAiFailure)[] = [];
  try {
    for (let index = 0; index < versionCount; index++) {
      const result = await assistant.propose({
        prompt: input.prompt,
        requestId: crypto.randomUUID(),
        revision: input.revision,
        selected: {
          description: input.description,
          id: input.id,
          text: input.text,
          title: input.title,
        },
      });
      if (!input.isCurrent()) return undefined;
      results.push(result);
      if ("error" in result && result.error === "changed") break;
    }
  } catch {
    results.push({ error: "unavailable" });
  }
  return results;
}

// One version beside the current text, with its own Use this action.
function AskAiVersion({
  current,
  index,
  option,
  pending,
  suggested,
  use,
}: {
  current: string;
  index: number;
  option: AskAiOption;
  pending: boolean;
  suggested: string;
  use: () => void;
}) {
  const t = useMessages().studio.sectionTools.askAi;
  return (
    <div className="grid min-w-0 gap-xs">
      <AssistantProposal
        currentCopy={current}
        currentLabel={t.now}
        draftNote={t.draftNote}
        layout="comparison"
        status={t.notApplied}
        suggestedCopy={suggested}
        suggestedLabel={t.suggested}
        summary={option.summary}
        title={`${t.suggested} ${index + 1}`}
      />
      {option.missingFacts.length > 0 && (
        <p className="wrap-anywhere">
          <strong>{t.missing}</strong> {option.missingFacts.join(" · ")}
        </p>
      )}
      <Button disabled={pending} onClick={use} variant="outline">
        {t.use}
      </Button>
    </div>
  );
}

/** Asks AI for alternative versions of one text of the selected section. Nothing is saved from here. */
export function SimpleAskAi({ assistant, revision, section, field = "title", onApply }: Props) {
  const messages = useMessages().studio.sectionTools.askAi;
  const intro = field === "description";
  const block = typeof field === "string" ? undefined : field;
  const t = {
    ...messages,
    ...(intro ? messages.intro : undefined),
    ...(block ? messages.text : undefined),
  };
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [options, setOptions] = useState<AskAiOption[]>([]);
  const [notice, setNotice] = useState<Notice>();
  const [pending, setPending] = useState(false);
  const [undo, setUndo] = useState<AskAiUndo>();
  // Each new request or choice invalidates the previous one, so late replies are ignored.
  const session = useRef(0);
  const savedRevision = useRef(revision);
  const title = section.document.header?.title ?? "";
  const current = textValue(section, field) ?? "";
  // The server returns the intro or a block text of a version as its body.
  const textOf = (option: AskAiOption) => (field === "title" ? option.heading : option.body);

  useEffect(() => {
    if (savedRevision.current === revision) return;
    savedRevision.current = revision;
    session.current++;
    setPending(false);
    setOptions([]);
    setNotice("stale");
  }, [revision]);

  async function ask() {
    const text = prompt.trim();
    if (pending || !text) return;
    const token = ++session.current;
    setPending(true);
    setNotice(undefined);
    setOptions([]);
    const results = await requestVersions(assistant, {
      description: intro ? current : undefined,
      id: section.id,
      isCurrent: () => token === session.current,
      prompt: text,
      revision,
      text: block ? { ...block, value: current } : undefined,
      title,
    });
    if (!results) return;
    const collected = collectOptions(results);
    setPending(false);
    setOptions(collected.options);
    if (collected.error) setNotice(collected.error === "changed" ? "stale" : "failed");
  }

  async function use(option: AskAiOption) {
    const token = ++session.current;
    setPending(true);
    try {
      const result = await assistant.accept(option.ticket);
      if (token !== session.current) return;
      if ("error" in result) {
        setOptions([]);
        setNotice(result.error === "changed" ? "stale" : "failed");
        return;
      }
      if (textValue(result.section, field) !== textOf(option)) {
        setOptions([]);
        setNotice("failed");
        return;
      }
      const before = structuredClone(section);
      onApply(applyHeading(section, textOf(option), field));
      setUndo({ before, sectionId: section.id, value: textOf(option) });
      setOptions([]);
      setNotice("applied");
    } catch {
      if (token === session.current) setNotice("failed");
    } finally {
      if (token === session.current) setPending(false);
    }
  }

  function dismiss() {
    session.current++;
    setPending(false);
    setOptions([]);
    setNotice("dismissed");
  }

  function revert() {
    if (!undo || !canUndo(undo, section, field)) return;
    onApply(undoText(undo, section, field));
    setUndo(undefined);
    setNotice(undefined);
  }

  if (!open)
    return (
      <Button onClick={() => setOpen(true)} variant="outline">
        {t.title}
      </Button>
    );

  const undoable = canUndo(undo, section, field);
  const message: Partial<Record<Notice, string>> = {
    applied: t.applied,
    dismissed: t.dismissed,
    failed: t.failed,
    stale: t.stale,
  };

  return (
    <section aria-label={t.title} className="grid min-w-0 gap-sm text-sm" data-ask-ai="">
      <TextField
        disabled={pending}
        helperText={t.usage}
        label={t.prompt}
        maxLength={4000}
        onChange={(event) => setPrompt(event.currentTarget.value)}
        textarea
        value={prompt}
      />
      <Button disabled={pending || !prompt.trim()} onClick={ask}>
        {t.versions}
      </Button>
      {pending && <p role="status">{t.pending}</p>}
      {notice && notice !== "applied" && notice !== "dismissed" ? (
        <p role="alert">{message[notice]}</p>
      ) : (
        notice && <p role="status">{message[notice]}</p>
      )}
      {options.map((option, index) => (
        <AskAiVersion
          current={current}
          index={index}
          // biome-ignore lint/suspicious/noArrayIndexKey: the versions are a fixed list that is never reordered
          key={`${index}-${option.ticket}`}
          option={option}
          pending={pending}
          suggested={textOf(option)}
          use={() => use(option)}
        />
      ))}
      {options.length > 0 && (
        <Button onClick={dismiss} variant="ghost">
          {t.dismiss}
        </Button>
      )}
      {undo && undoable && (
        <Button onClick={revert} variant="outline">
          {t.undo}
        </Button>
      )}
      {undo && !undoable && <p role="status">{t.undoUnavailable}</p>}
    </section>
  );
}

/** Lets the owner choose one text of a text or card block, then asks AI about it. */
export function SimpleAskAiText(props: Omit<Props, "field">) {
  const t = useMessages().studio.sectionTools.askAi.text;
  const [chosen, setChosen] = useState("");
  const texts = blockTexts(props.section).map((item) => ({
    ...item,
    key: `${item.blockId}.${item.name}`,
  }));
  const text = texts.find((item) => item.key === chosen) ?? texts[0];
  if (!text) return null;
  return (
    <div className="grid min-w-0 gap-sm">
      <SelectField label={t.choose} onValueChange={setChosen} value={text.key}>
        {texts.map((item) => (
          <SelectItem key={item.key} value={item.key}>
            {`${t.fields[item.field.label as keyof typeof t.fields]}: ${item.field.value.slice(0, 40)}`}
          </SelectItem>
        ))}
      </SelectField>
      {/* A new choice starts a new conversation, so versions never cross between texts. */}
      <SimpleAskAi
        {...props}
        field={{ blockId: text.blockId, name: text.name }}
        key={`${props.section.id}.${text.key}`}
      />
    </div>
  );
}
