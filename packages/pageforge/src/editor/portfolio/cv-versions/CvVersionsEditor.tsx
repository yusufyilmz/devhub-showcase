"use client";
import { useEffect, useState } from "react";

import { createCvVariant } from "@internal/types";
import { CvVersionsEditor as Versions } from "@mystudio/ui/cv";

import { CvJobReview } from "./CvJobReview";
import { CvVersionFields } from "./CvVersionFields";
import type { CvLibrary, CvVersionsProps } from "./types";

export type { CvLibraryActions, CvLibraryResult } from "./types";

export function CvVersionsEditor({
  profile,
  sourceRevision,
  load,
  save,
  downloadHref,
  requestInterviewPrep,
}: CvVersionsProps) {
  const [library, setLibrary] = useState<CvLibrary>({ revision: 0, variants: [] });
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    let cancelled = false;
    load()
      .then((value) => {
        if (!cancelled) setLibrary(value);
      })
      .catch(() => {
        if (!cancelled)
          setError(
            "CV storage unavailable. Your portfolio is unchanged. Check that private CV storage is configured.",
          );
      })
      .finally(() => {
        if (!cancelled) setBusy(false);
      });
    return () => {
      cancelled = true;
    };
  }, [load]);
  const variant = library.variants.find((item) => item.id === selected);
  const add = (item: CvLibrary["variants"][number]) => {
    setLibrary({ ...library, variants: [...library.variants, item] });
    setSelected(item.id);
    setDirty(true);
  };
  async function persist() {
    setBusy(true);
    setError("");
    try {
      setLibrary(await save(library));
      setDirty(false);
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Save failed; your local versions are retained.",
      );
    } finally {
      setBusy(false);
    }
  }
  const createDisabled = busy || library.variants.length >= 8;
  return (
    <Versions
      busy={busy}
      createDisabled={createDisabled}
      dirty={dirty}
      downloadHref={variant && !dirty ? downloadHref(variant.id) : undefined}
      error={error}
      onCreate={() => add(createCvVariant(profile, sourceRevision, "New CV version"))}
      onDuplicate={() => {
        if (variant)
          add({
            ...structuredClone(variant),
            id: crypto.randomUUID(),
            name: `${variant.name.slice(0, 80)} · copy`,
          });
      }}
      onRemove={() => {
        setLibrary({
          ...library,
          variants: library.variants.filter((item) => item.id !== selected),
        });
        setSelected("");
        setDirty(true);
      }}
      onSave={persist}
      onSelect={setSelected}
      selected={selected}
      sourceRevision={sourceRevision}
      variant={variant}
      variants={library.variants}
    >
      {variant && (
        <>
          <CvVersionFields
            onChange={(next) => {
              setLibrary({
                ...library,
                variants: library.variants.map((item) => (item.id === next.id ? next : item)),
              });
              setDirty(true);
            }}
            variant={variant}
          />
          <CvJobReview
            disabled={createDisabled}
            key={variant.id}
            onCreate={add}
            requestInterviewPrep={requestInterviewPrep}
            variant={variant}
          />
        </>
      )}
    </Versions>
  );
}
