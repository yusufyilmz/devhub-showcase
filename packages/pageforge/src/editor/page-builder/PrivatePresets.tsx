"use client";

import { useEffect, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeTemplateRecord,
} from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@mystudio/ui/dialog";
import { SelectField, SelectItem } from "@mystudio/ui/select";
import { Switch } from "@mystudio/ui/switch";
import { TextField } from "@mystudio/ui/text-field";

import { sectionFromBlock, sectionName } from "../../document/pages/editor";
import { createSection } from "../../document/sections/documents";

type Entry = {
  id: string;
  kind: PageForgeTemplateRecord["kind"];
  revision: number;
  name: string;
  definitionId?: string;
};
export type Presets = {
  list: () => Promise<Entry[]>;
  save: (
    id: string,
    input: PageForgeTemplateRecord,
    definitionRevision?: number,
  ) => Promise<Entry | null>;
  load: (entry: Entry) => Promise<PageForgeSectionDraft | PageForgePageDraft | null>;
  archive?: (entry: Entry) => Promise<boolean>;
};

type Props = {
  page: PageForgePageDraft;
  presets: Presets;
  insert: (draft: PageForgeSectionDraft) => void;
  replace: (draft: PageForgePageDraft) => boolean;
};
type Option = { id: string; label: string; single?: boolean } & (
  | { kind: "page-template"; page: PageForgePageDraft }
  | { kind: "section-template" | "group-template"; section: PageForgeSectionDraft }
);

function sources(page: PageForgePageDraft, group: string, entire: string) {
  const options: Option[] = [];
  for (const { id, document } of page.sections) {
    if (document.kind !== "composition") continue;
    const label = sectionName({ document, id });
    options.push({ id, kind: "section-template", label, section: { document, id } });
    function collect(nodes: PageForgeSectionNode[], parent: string) {
      for (const [i, node] of nodes.entries()) {
        const isGroup = node.kind === "group";
        const section = createSection(id);
        section.document.content = [node];
        section.document.theme = document.kind === "composition" ? document.theme : undefined;
        const name = `${parent} · ${isGroup ? group : node.kind} ${i + 1}`;
        options.push({
          id: node.id,
          kind: isGroup ? "group-template" : "section-template",
          label: name,
          section,
          single: !isGroup,
        });
        if (isGroup) collect(node.children, name);
      }
    }
    collect(document.content, label);
  }
  options.push({
    id: "page",
    kind: "page-template",
    label: `${entire} · ${page.document.title}`,
    page,
  });
  return options;
}

function recordFor(choice: Option, name: string, keep: boolean): PageForgeTemplateRecord {
  if (choice.kind === "page-template")
    return { kind: choice.kind, name, page: choice.page, schemaVersion: 1 };
  const section = structuredClone(choice.section);
  if (!keep) section.document.theme = undefined;
  return { kind: choice.kind, name, schemaVersion: 1, section };
}

function Source({
  page,
  pending,
  entries,
  save,
  insert,
  fail,
}: Pick<Props, "page" | "insert"> & {
  pending: boolean;
  entries: Entry[];
  save: (record: PageForgeTemplateRecord, custom: boolean, previous?: Entry) => Promise<boolean>;
  fail: () => void;
}) {
  const { privatePresets: t, sectionTools } = useMessages().studio;
  const [options] = useState(() => sources(page, sectionTools.group, t.page));
  const [selected, select] = useState(options[0]?.id ?? "page");
  const [name, setName] = useState("");
  const [keep, setKeep] = useState(false);
  const [custom, setCustom] = useState(false);
  const [target, setTarget] = useState("new");
  const match = options.find((o) => o.id === selected);
  if (!match) return null;
  const choice = match;
  const pageSource = choice.kind === "page-template";
  const definition = pageSource || (choice.kind === "section-template" && custom);
  const definitions = entries.filter((e) => e.definitionId && e.kind === choice.kind);
  const previous = definition ? definitions.find((e) => e.id === target) : undefined;
  function changeTarget(value: string) {
    setTarget(value);
    setName(definitions.find((e) => e.id === value)?.name ?? "");
  }
  async function submit() {
    if (await save(recordFor(choice, name.trim(), keep), definition, previous)) changeTarget("new");
  }
  function addBlock() {
    if (!("section" in choice)) return;
    try {
      const { content, theme } = choice.section.document;
      insert(sectionFromBlock(content[0], keep ? theme : undefined));
    } catch {
      fail();
    }
  }
  return (
    <>
      <SelectField
        disabled={pending}
        label={t.source}
        onValueChange={(v) => {
          select(v);
          changeTarget("new");
        }}
        value={choice.id}
      >
        {options.map((o) => (
          <SelectItem key={o.id} value={o.id}>
            {o.label}
          </SelectItem>
        ))}
      </SelectField>
      {choice.single && (
        <Button disabled={pending} onClick={addBlock} variant="outline">
          {t.addBlock}
        </Button>
      )}
      {!pageSource && (
        <div className="flex items-center justify-between gap-md rounded-lg border p-sm">
          {t.keep}
          <Switch aria-label={t.keep} checked={keep} disabled={pending} onCheckedChange={setKeep} />
        </div>
      )}
      {choice.kind === "section-template" && (
        <div className="flex items-center justify-between gap-md rounded-lg border p-sm">
          {t.custom}
          <Switch
            aria-label={t.custom}
            checked={custom}
            disabled={pending}
            onCheckedChange={(v) => {
              setCustom(v);
              changeTarget("new");
            }}
          />
        </div>
      )}
      {definition && definitions.length > 0 && (
        <SelectField
          disabled={pending}
          label={t.definition}
          onValueChange={changeTarget}
          value={target}
        >
          <SelectItem value="new">{t.create}</SelectItem>
          {definitions.map((e) => (
            <SelectItem key={e.id} value={e.id}>
              {e.name} · v{e.revision}
            </SelectItem>
          ))}
        </SelectField>
      )}
      <TextField
        disabled={pending}
        label={t.name}
        maxLength={120}
        onChange={(event) => setName(event.target.value)}
        value={name}
      />
      <Button disabled={pending || !name.trim()} onClick={submit}>
        {previous ? t.update : definition ? t.create : t.save}
      </Button>
    </>
  );
}

function Entries({
  entries,
  pending,
  add,
  archive,
}: {
  entries: Entry[];
  pending: boolean;
  add: (entry: Entry) => void;
  archive?: (entry: Entry) => void;
}) {
  const { privatePresets: t, sectionTools } = useMessages().studio;
  const [confirm, setConfirm] = useState<{ entry: Entry; action: "archive" | "replace" }>();
  if (confirm) {
    const remove = confirm.action === "archive";
    return (
      <div className="grid gap-sm">
        <strong>{confirm.entry.name}</strong>
        <p>{remove ? t.archiveHelp : t.replaceHelp}</p>
        <Button
          disabled={pending}
          onClick={() => {
            setConfirm(undefined);
            if (remove) archive?.(confirm.entry);
            else add(confirm.entry);
          }}
        >
          {remove ? t.archive : t.replace}
        </Button>
        <Button disabled={pending} onClick={() => setConfirm(undefined)} variant="outline">
          {sectionTools.combineCancel}
        </Button>
      </div>
    );
  }
  return (
    <div className="grid max-h-[28dvh] gap-xs overflow-auto">
      {entries.map((entry) => {
        const page = entry.kind === "page-template";
        return (
          <div className="flex min-w-0 items-center gap-xs" key={entry.kind + entry.id}>
            <Button
              className="min-w-0 flex-1 justify-start"
              disabled={pending}
              onClick={() => (page ? setConfirm({ action: "replace", entry }) : add(entry))}
              variant="outline"
            >
              <span className="truncate">
                {page ? t.usePage : t.insert} {entry.name}
              </span>
              {entry.definitionId && <small aria-hidden="true">v{entry.revision}</small>}
            </Button>
            {archive && (
              <Button
                aria-label={`${t.archive} ${entry.name}`}
                disabled={pending}
                onClick={() => setConfirm({ action: "archive", entry })}
                variant="ghost"
              >
                {t.archive}
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Library({ page, presets, insert, replace, close }: Props & { close: () => void }) {
  const { privatePresets: t, sectionTools } = useMessages().studio;
  const [entries, setEntries] = useState<Entry[]>([]);
  const [pending, setPending] = useState(true);
  const [error, setError] = useState(false);
  const active = useRef(false);

  useEffect(() => {
    active.current = true;
    let mounted = true;
    presets
      .list()
      .then((items) => {
        if (mounted) setEntries(items);
      })
      .catch(() => {
        if (mounted) setError(true);
      })
      .finally(() => {
        if (mounted) setPending(false);
      });
    return () => {
      active.current = false;
      mounted = false;
    };
  }, [presets]);

  async function run<T>(operation: () => Promise<T>) {
    if (pending) return;
    setPending(true);
    setError(false);
    const result = await operation().catch(() => null);
    if (!active.current) return;
    setPending(false);
    if (!result) setError(true);
    return result;
  }

  async function save(record: PageForgeTemplateRecord, custom: boolean, previous?: Entry) {
    const id = previous?.id ?? crypto.randomUUID();
    const saved = await run(() =>
      custom ? presets.save(id, record, previous?.revision ?? 0) : presets.save(id, record),
    );
    if (!saved) return false;
    setEntries((list) => [
      saved,
      ...list.filter((e) => e.id !== saved.id || e.kind !== saved.kind),
    ]);
    return true;
  }

  async function add(entry: Entry) {
    const draft = await run(() => presets.load(entry));
    if (!draft) return;
    if ("sections" in draft) {
      if (replace(draft)) close();
      else setError(true);
    } else insert(draft);
  }

  async function archive(entry: Entry) {
    const action = presets.archive;
    if (action && (await run(() => action(entry))))
      setEntries((list) => list.filter((e) => e !== entry));
  }

  return (
    <DialogContent
      actions={
        <DialogClose asChild>
          <Button variant="outline">{sectionTools.combineCancel}</Button>
        </DialogClose>
      }
      bodyClassName="grid gap-md"
      description={t.help}
      title={t.title}
    >
      <Source
        entries={entries}
        fail={() => setError(true)}
        insert={insert}
        page={page}
        pending={pending}
        save={save}
      />
      <h3 className="font-semibold">{t.open}</h3>
      {pending && <p role="status">{t.loading}</p>}
      {error && <p role="alert">{t.failed}</p>}
      {!pending && !entries.length && !error && <p>{t.empty}</p>}
      <Entries
        add={add}
        archive={presets.archive ? archive : undefined}
        entries={entries}
        pending={pending}
      />
    </DialogContent>
  );
}

export function PrivatePresets(props: Props) {
  const { privatePresets: t } = useMessages().studio;
  const [open, setOpen] = useState(false);
  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          {t.open}
        </Button>
      </DialogTrigger>
      {open && <Library {...props} close={() => setOpen(false)} />}
    </Dialog>
  );
}
