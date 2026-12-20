"use client";

import { useState } from "react";

import { LiveSectionPreview, sectionExamples } from "@internal/pageforge/portfolio/section-catalog";
import { Button } from "@mydevstudio/ui/button";
import { Lightbox } from "@mydevstudio/ui/lightbox";

export function SectionGallery() {
  const [index, setIndex] = useState<number | null>(null);
  const items = sectionExamples.map(({ id, name, description }) => ({
    content: (
      <div className="w-full min-w-0">
        <LiveSectionPreview exampleId={id} />
      </div>
    ),
    description,
    id,
    title: name,
  }));

  return (
    <Lightbox
      className="max-w-6xl"
      index={index}
      items={items}
      layout="preview"
      onIndexChange={setIndex}
      trigger={
        <Button type="button" variant="outline">
          Open section gallery
        </Button>
      }
    />
  );
}
