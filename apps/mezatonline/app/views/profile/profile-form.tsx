"use client";

import { useActionState } from "react";

import type { ProfileDetails } from "@shared/mezatonline-lib/repositories/profiles";
import { Input as SharedInput } from "@shared/ui/input";
import { Save } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { Textarea } from "../../components/textarea";
import type { FormAction, ProfileSaveState } from "../types/form-actions";

export function ProfileForm({
  labels,
  locale,
  profile,
  updateProfile,
}: {
  labels: Messages["profile"];
  locale: Locale;
  profile: ProfileDetails | null;
  updateProfile: FormAction<ProfileSaveState>;
}) {
  const [state, submit, pending] = useActionState<ProfileSaveState, FormData>(updateProfile, {
    message: "",
    status: "idle",
  });
  const values = state.values ?? profile;

  return (
    <form action={submit} aria-busy={pending} className="grid gap-5 sm:grid-cols-2">
      <SharedInput name="locale" type="hidden" unstyled value={locale} />
      <div className="grid gap-2">
        <Label htmlFor="username">{labels.username}</Label>
        <Input
          aria-describedby="username-hint"
          autoComplete="username"
          defaultValue={values?.username ?? ""}
          id="username"
          maxLength={30}
          name="username"
          pattern="[A-Za-z0-9_]{3,30}"
        />
        <p className="text-muted-foreground text-sm" id="username-hint">
          {labels.usernameHint}
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="avatar">{labels.avatar}</Label>
        <Input
          defaultValue={values?.avatar_url ?? ""}
          id="avatar"
          maxLength={500}
          name="avatar"
          type="url"
        />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="bio">{labels.bio}</Label>
        <Textarea defaultValue={values?.bio ?? ""} id="bio" maxLength={500} name="bio" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="city">{labels.city}</Label>
        <Input
          autoComplete="address-level2"
          defaultValue={values?.city ?? ""}
          id="city"
          maxLength={80}
          name="city"
        />
      </div>
      <fieldset className="grid gap-1.5 rounded-xl border bg-secondary/25 px-3 pb-3 sm:col-span-2">
        <legend className="px-2 text-sm font-semibold">{labels.privacy}</legend>
        <p className="px-2 text-sm text-muted-foreground">{labels.privacyHint}</p>
        <Label className="min-h-11 cursor-pointer gap-3 rounded-lg px-2 transition-colors duration-theme ease-theme hover:bg-accent focus-within:bg-accent">
          <SharedInput
            className="size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            defaultChecked={values?.show_followed_collections}
            name="showFollowedCollections"
            type="checkbox"
            unstyled
          />
          {labels.showFollowedCollections}
        </Label>
        <Label className="min-h-11 cursor-pointer gap-3 rounded-lg px-2 transition-colors duration-theme ease-theme hover:bg-accent focus-within:bg-accent">
          <SharedInput
            className="size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            defaultChecked={values?.show_purchases}
            name="showPurchases"
            type="checkbox"
            unstyled
          />
          {labels.showPurchases}
        </Label>
      </fieldset>
      {state.message && (
        <Banner
          className="mb-0 sm:col-span-2"
          live={state.status === "error" ? "assertive" : "polite"}
          role={state.status === "error" ? "alert" : "status"}
          variant={state.status === "error" ? "destructive" : "success"}
        >
          {state.message}
        </Banner>
      )}
      <Button
        className="min-h-11 justify-self-start sm:col-span-2"
        disabled={pending}
        type="submit"
      >
        <DecorativeIcon icon={Save} />
        {pending ? labels.saving : labels.save}
      </Button>
    </form>
  );
}
