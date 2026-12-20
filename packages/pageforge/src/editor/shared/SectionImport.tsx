"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeAsset, PageForgeSectionDraft } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { ArrowLeft, Plus } from "@mydevstudio/ui/icons";
import { Label } from "@mydevstudio/ui/label";
import { Textarea } from "@mydevstudio/ui/textarea";

import { sectionReferences } from "../../sections/identity";
import { importSection } from "../../sections/import-section";

const sampleShop = "https://your-shop.example/";
const sampleEvent = "https://your-organizer.example/";
const shop = JSON.stringify(
  {
    filters: {
      allLabel: "All",
      label: "Collection",
      options: [{ id: "table", label: "Tableware" }],
    },
    items: [
      {
        actionLabel: "Buy bowl",
        category: "table",
        href: `${sampleShop}checkout/bowl`,
        id: "bowl",
        price: "€28",
        title: "Clay bowl",
      },
      {
        actionLabel: "View vase",
        category: "Decor",
        href: `${sampleShop}vase`,
        id: "vase",
        price: "€48",
        title: "Glazed vase",
      },
    ],
    layout: "filtered",
    title: "Ceramics",
  },
  null,
  2,
);
const event = JSON.stringify(
  {
    audience: "Beginners",
    date: "12 April",
    description: "Shape and glaze a small bowl.",
    introduction: "A morning at the pottery wheel",
    labels: {
      about: "About",
      audience: "For",
      date: "Date",
      location: "Venue",
      registration: "Registration",
      speakers: "Speakers",
      time: "Time",
    },
    location: "East workshop",
    registration: {
      action: { href: `${sampleEvent}workshop`, label: "Reserve a place" },
      note: "Materials included",
      status: "Open",
    },
    speakers: [{ description: "Ceramic artist", id: "anna", name: "Anna Cruz" }],
    time: "10:00–12:00",
    timeZone: "Europe/Madrid",
    title: "Open studio",
  },
  null,
  2,
);

type Props = {
  assets: PageForgeAsset[];
  onAdd: (draft: PageForgeSectionDraft) => void;
  onCancel: () => void;
  preview: (draft: PageForgeSectionDraft) => ReactNode;
};

export function SectionImport({ assets, onAdd, onCancel, preview }: Props) {
  const labels = useMessages().studio.sectionImport;
  const input = useId();
  const back = useRef<HTMLButtonElement>(null);
  const [source, setSource] = useState("");
  const [result, setResult] = useState<ReturnType<typeof importSection> | null>();
  const approved = assets.filter((asset) => asset.status === "approved");
  const invalid =
    result === null ||
    (result &&
      sectionReferences(result.draft).assetId.some(
        (id) => !approved.some((asset) => asset.id === id),
      ));
  const hasEdits = !!source && source !== shop && source !== event;
  const sampleLinks = result?.links.some(
    (link) => link.startsWith(sampleShop) || link.startsWith(sampleEvent),
  );

  useEffect(() => {
    back.current?.focus();
  }, []);

  function change(json: string) {
    setSource(json);
    setResult(undefined);
  }
  function review() {
    try {
      setResult(importSection(source, assets));
    } catch {
      setResult(null);
    }
  }

  return (
    <div className="grid min-w-0 gap-sm text-sm">
      <Button onClick={onCancel} ref={back} type="button" variant="ghost">
        <ArrowLeft /> {labels.back}
      </Button>
      <h3 className="font-semibold">{labels.open}</h3>
      <p className="text-muted-foreground">{labels.examples}</p>
      <div className="flex flex-wrap gap-xs">
        <Button disabled={hasEdits} onClick={() => change(shop)} type="button" variant="outline">
          {labels.shopExample}
        </Button>
        <Button disabled={hasEdits} onClick={() => change(event)} type="button" variant="outline">
          {labels.eventExample}
        </Button>
      </div>
      <details>
        <summary className="cursor-pointer font-medium">{labels.supported}</summary>
        <div className="mt-sm grid gap-sm wrap-anywhere text-muted-foreground">
          <p>{labels.shop}</p>
          <p>{labels.shopFields}</p>
          <p>{labels.event}</p>
          <p>{labels.facts}</p>
          <p>{labels.registration}</p>
          <p>{labels.linkHelp}</p>
          <p>{labels.images}</p>
          {!!approved.length && (
            <ul className="grid gap-xs">
              {approved.map(({ id, label }) => (
                <li key={id}>
                  {label} <code className="select-all">{id}</code>
                </li>
              ))}
            </ul>
          )}
        </div>
      </details>
      <Label htmlFor={input}>{labels.source}</Label>
      <Textarea
        aria-invalid={invalid}
        className="min-w-0 font-mono text-sm"
        id={input}
        onChange={(e) => change(e.target.value)}
        rows={8}
        spellCheck={false}
        value={source}
      />
      <Button disabled={!source.trim()} onClick={review} type="button">
        {labels.preview}
      </Button>
      {invalid ? (
        <p role="alert">{labels.invalid}</p>
      ) : (
        result && (
          <>
            <div data-catalog-preview="">{preview(result.draft)}</div>
            {!!result.links.length && (
              <>
                <p role="status">{sampleLinks ? labels.replace : labels.destinations}</p>
                <ul className="grid gap-xs wrap-anywhere text-muted-foreground">
                  {[...new Set(result.links)].map((link) => (
                    <li key={link}>
                      <bdi>{link}</bdi>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <Button disabled={sampleLinks} onClick={() => onAdd(result.draft)} type="button">
              <Plus />
              {labels.add}
            </Button>
          </>
        )
      )}
    </div>
  );
}
