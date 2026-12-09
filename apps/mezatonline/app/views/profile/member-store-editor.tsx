"use client";

import { useState } from "react";

import type {
  MemberStoreDesign,
  PublicMemberStore,
} from "@shared/mezatonline-lib/repositories/profiles";
import { isStoreImageUrl, previewStoreImages } from "@shared/mezatonline-lib/services/marketplace";
import { Input as SharedInput } from "@shared/ui/input";
import { Store } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { NativeSelect, NativeSelectOption } from "../../components/native-select";
import { Textarea } from "../../components/textarea";
import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import { StorefrontView } from "./storefront-view";

type Item = PublicMemberStore["items"][number];

const stageClassName =
  "grid min-w-0 gap-3 rounded-xl border bg-secondary/25 px-4 pb-4 [&_[data-slot=native-select-wrapper]]:w-full";

function publicationStatus(
  labels: Messages["storeEditor"],
  isPublic: boolean,
  previewDesign: MemberStoreDesign,
  published: MemberStoreDesign | null,
) {
  if (!isPublic) return labels.notPublished;
  if (published && !sameDesign(previewDesign, published)) return labels.publishedDraft;
  return labels.publishedLive;
}

function saveFeedback(labels: Messages["storeEditor"], notice?: string) {
  if (notice === "draft") return labels.draftSaved;
  if (notice === "publish") return labels.published;
  if (notice === "unpublish") return labels.unpublished;
  return null;
}

function hasInvalidImage(values: string[]) {
  return values.some((url) => url.trim() !== "" && !isStoreImageUrl(url.trim()));
}

function sameDesign(left: MemberStoreDesign, right: MemberStoreDesign) {
  return (
    left.accent === right.accent &&
    left.appearance === right.appearance &&
    left.avatarUrl === right.avatarUrl &&
    left.bio === right.bio &&
    left.coverUrl === right.coverUrl &&
    left.layout === right.layout &&
    left.gallery.join("\n") === right.gallery.join("\n")
  );
}

export function MemberStoreEditor({
  action,
  design,
  isPublic,
  items,
  locale,
  messages,
  notice,
  published = null,
  username,
}: {
  action: (form: FormData) => Promise<void>;
  design: MemberStoreDesign;
  isPublic: boolean;
  items: Item[];
  locale: Locale;
  messages: Messages;
  notice?: string;
  published?: MemberStoreDesign | null;
  username: string;
}) {
  const labels = messages.storeEditor;
  const [bio, setBio] = useState(design.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState(design.avatarUrl ?? "");
  const [coverUrl, setCoverUrl] = useState(design.coverUrl ?? "");
  const [gallery, setGallery] = useState(design.gallery.join("\n"));
  const [layout, setLayout] = useState(design.layout);
  const [appearance, setAppearance] = useState(design.appearance);
  const [accent, setAccent] = useState(design.accent);
  const previewDesign: MemberStoreDesign = {
    accent,
    appearance,
    avatarUrl: isStoreImageUrl(avatarUrl) ? avatarUrl : null,
    bio: bio.trim() || null,
    coverUrl: isStoreImageUrl(coverUrl) ? coverUrl : null,
    gallery: previewStoreImages(gallery.split(/\r?\n/)),
    layout,
  };
  const imageInvalid = hasInvalidImage([avatarUrl, coverUrl, ...gallery.split(/\r?\n/)]);
  const publication = publicationStatus(labels, isPublic, previewDesign, published);
  const feedback = saveFeedback(labels, notice);
  return (
    <ShellLayout
      description={labels.livePreviewNote}
      headerActions={
        <HeaderLink href={`/${locale}/${username}`} icon={Store}>
          {messages.memberStore.manageStore}
        </HeaderLink>
      }
      title={messages.memberStore.editStore}
    >
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]">
        <form action={action} className="grid min-w-0 gap-4">
          <SharedInput name="locale" type="hidden" unstyled value={locale} />
          <SharedInput name="username" type="hidden" unstyled value={username} />
          <p>{publication}</p>
          {notice === "failed" && (
            <p className="text-destructive" role="alert">
              {labels.failed}
            </p>
          )}
          {feedback && <p role="status">{feedback}</p>}
          <fieldset className={stageClassName}>
            <legend className="mb-2 px-2 text-sm font-medium">{labels.identity}</legend>
            <div className="grid gap-2">
              <Label htmlFor="store-bio">{labels.bio}</Label>
              <Textarea
                id="store-bio"
                maxLength={500}
                name="bio"
                onChange={(event) => setBio(event.target.value)}
                value={bio}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-avatar">{labels.avatar}</Label>
              <Input
                className="min-h-11"
                id="store-avatar"
                maxLength={500}
                name="avatarUrl"
                onChange={(event) => setAvatarUrl(event.target.value)}
                type="url"
                value={avatarUrl}
              />
            </div>
          </fieldset>
          <fieldset className={stageClassName}>
            <legend className="mb-2 px-2 text-sm font-medium">{labels.coverMedia}</legend>
            <div className="grid gap-2">
              <Label htmlFor="store-cover">{labels.cover}</Label>
              <Input
                className="min-h-11"
                id="store-cover"
                maxLength={500}
                name="coverUrl"
                onChange={(event) => setCoverUrl(event.target.value)}
                type="url"
                value={coverUrl}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-gallery">{labels.gallery}</Label>
              <Textarea
                aria-describedby="gallery-guidance"
                id="store-gallery"
                maxLength={2004}
                name="gallery"
                onChange={(event) => setGallery(event.target.value)}
                value={gallery}
              />
              <p className="text-sm text-muted-foreground" id="gallery-guidance">
                {labels.galleryHint}
              </p>
            </div>
            {imageInvalid && <p className="text-sm text-destructive">{labels.imageInvalid}</p>}
          </fieldset>
          <fieldset className={stageClassName}>
            <legend className="mb-2 px-2 text-sm font-medium">{labels.accentLayout}</legend>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="store-layout">{labels.layout}</Label>
                <NativeSelect
                  className="min-h-11"
                  id="store-layout"
                  name="layout"
                  onChange={(event) => setLayout(event.target.value as MemberStoreDesign["layout"])}
                  value={layout}
                >
                  <NativeSelectOption value="classic">{labels.classic}</NativeSelectOption>
                  <NativeSelectOption value="grid">{labels.grid}</NativeSelectOption>
                </NativeSelect>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="store-appearance">{labels.appearance}</Label>
                <NativeSelect
                  className="min-h-11"
                  id="store-appearance"
                  name="appearance"
                  onChange={(event) =>
                    setAppearance(event.target.value as MemberStoreDesign["appearance"])
                  }
                  value={appearance}
                >
                  <NativeSelectOption value="light">{labels.light}</NativeSelectOption>
                  <NativeSelectOption value="dark">{labels.dark}</NativeSelectOption>
                </NativeSelect>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="store-accent">{labels.accent}</Label>
                <NativeSelect
                  className="min-h-11"
                  id="store-accent"
                  name="accent"
                  onChange={(event) => setAccent(event.target.value as MemberStoreDesign["accent"])}
                  value={accent}
                >
                  <NativeSelectOption value="indigo">{labels.indigo}</NativeSelectOption>
                  <NativeSelectOption value="teal">{labels.teal}</NativeSelectOption>
                  <NativeSelectOption value="amber">{labels.amber}</NativeSelectOption>
                </NativeSelect>
              </div>
            </div>
          </fieldset>
          <div className="grid gap-2 sm:flex sm:flex-wrap">
            <Button
              className="min-h-11"
              name="operation"
              type="submit"
              value="draft"
              variant="outline"
            >
              {labels.saveDraft}
            </Button>
            <Button
              className="min-h-11"
              name="operation"
              type="submit"
              value="preview"
              variant="outline"
            >
              {labels.preview}
            </Button>
            <Button className="min-h-11" name="operation" type="submit" value="publish">
              {labels.publish}
            </Button>
            {isPublic && (
              <Button
                className="min-h-11"
                formNoValidate
                name="operation"
                type="submit"
                value="unpublish"
                variant="ghost"
              >
                {labels.unpublish}
              </Button>
            )}
          </div>
        </form>
        <section aria-label={labels.livePreview} className="grid min-w-0 gap-3">
          <h2 className="font-display text-2xl">{labels.livePreview}</h2>
          <StorefrontView
            locale={locale}
            lot="storefront"
            messages={messages}
            preview
            store={{ ...previewDesign, items, username }}
          />
        </section>
      </div>
    </ShellLayout>
  );
}
