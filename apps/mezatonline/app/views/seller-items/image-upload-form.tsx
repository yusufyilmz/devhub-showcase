"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { maxImageBytes } from "@shared/mezatonline-lib/services/catalog-draft";
import { Upload } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { Progress } from "../../components/progress";

function fill(template: string, params: Record<string, number | string>) {
  return Object.entries(params).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export function ImageUploadForm({
  itemId,
  labels,
  locale,
}: {
  itemId: string;
  labels: Messages["sellerItems"];
  locale: Locale;
}) {
  const router = useRouter();
  const [failures, setFailures] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [progress, setProgress] = useState<{
    completed: number;
    name: string;
    total: number;
  } | null>(null);
  const [status, setStatus] = useState<"idle" | "failed" | "done">("idle");

  async function sendPhoto(file: File) {
    if (file.size > maxImageBytes) return fill(labels.fileTooLarge, { name: file.name });
    const body = new FormData();
    body.set("itemId", itemId);
    body.set("photo", file);
    const response = await fetch(`/${locale}/account/items/images`, { body, method: "POST" }).catch(
      () => null,
    );
    return response?.ok ? null : fill(labels.fileFailed, { name: file.name });
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const input = form.querySelector<HTMLInputElement>('input[name="photos"]');
    const files = Array.from(input?.files ?? []).filter(({ size }) => size > 0);
    if (!files.length) return;
    setPending(true);
    setStatus("idle");
    setFailures([]);
    setProgress({ completed: 0, name: files[0]?.name ?? "", total: files.length });
    const problems: string[] = [];
    let completed = 0;
    for (const file of files) {
      setProgress({ completed, name: file.name, total: files.length });
      const problem = await sendPhoto(file);
      if (problem) problems.push(problem);
      completed += 1;
      setProgress({ completed, name: file.name, total: files.length });
    }
    setPending(false);
    setProgress(null);
    setFailures(problems);
    setStatus(problems.length ? "failed" : "done");
    form.reset();
    router.refresh();
  }

  return (
    <form
      aria-busy={pending}
      className="grid gap-3 rounded-xl border border-dashed bg-secondary/25 p-4"
      onSubmit={upload}
    >
      <Label htmlFor="item-photos">{labels.photos}</Label>
      <Input
        accept="image/jpeg,image/png,image/webp"
        aria-describedby="photo-guidelines"
        disabled={pending}
        id="item-photos"
        multiple
        name="photos"
        required
        type="file"
      />
      <p className="text-muted-foreground text-sm" id="photo-guidelines">
        {labels.photoGuidelines}
      </p>
      {progress ? (
        <div className="grid gap-2">
          <Progress
            aria-label={fill(labels.uploadProgress, progress)}
            value={Math.round((progress.completed / progress.total) * 100)}
          />
          <p className="text-muted-foreground text-sm">{fill(labels.uploadProgress, progress)}</p>
        </div>
      ) : null}
      {status === "failed" && (
        <Banner live="assertive" role="alert" variant="destructive">
          <p>{labels.uploadFailed}</p>
          {failures.length > 0 ? (
            <ul className="mt-2 grid gap-1">
              {failures.map((failure) => (
                <li key={failure}>{failure}</li>
              ))}
            </ul>
          ) : null}
        </Banner>
      )}
      {status === "done" && <Banner variant="success">{labels.uploaded}</Banner>}
      <Button
        className="min-h-11 justify-self-start"
        disabled={pending}
        type="submit"
        variant="outline"
      >
        <DecorativeIcon icon={Upload} />
        {pending ? labels.uploading : labels.upload}
      </Button>
    </form>
  );
}
