"use client";

import { useState } from "react";

import { applyGoogleProfile, type GoogleImportField } from "@internal/types";
import {
  type GoogleProfileCategory,
  googleProfileCategories,
  googleProfilePermissions,
} from "@mystudio/services/auth/providers";
import { Button } from "@mystudio/ui/button";
import { Card } from "@mystudio/ui/card";
import { Checkbox } from "@mystudio/ui/checkbox";
import { Label } from "@mystudio/ui/label";
import { SectionHeading } from "@mystudio/ui/section-heading";

import { useGoogleImport } from "@/hooks/google-import/useGoogleImport";
import type {
  GoogleImportEditorOptions,
  GoogleImportWorkspaceOptions,
} from "@/types/google-import/types";

import { GoogleImportReview } from "./GoogleImportReview";

export function GoogleImportEditor({
  profile,
  onChange,
  managed = false,
}: GoogleImportEditorOptions) {
  return (
    <Card asChild interaction="static" layout="custom">
      <section
        aria-labelledby="google-import-title"
        className="editor-card grid min-w-0 gap-md p-md md:p-lg"
      >
        <SectionHeading
          description={
            managed
              ? "Google import is available in your own portfolio workspace."
              : "Choose the profile details you want to bring into your draft. You’ll review each detail before applying it."
          }
          eyebrow="Profile import"
          id="google-import-title"
          level={2}
          title="Import from Google"
        />
        {!managed && <GoogleImportWorkspace onChange={onChange} profile={profile} />}
      </section>
    </Card>
  );
}

function GoogleImportWorkspace({ profile, onChange }: GoogleImportWorkspaceOptions) {
  const state = useGoogleImport();
  const [categories, setCategories] = useState<GoogleProfileCategory[]>(["basic"]);
  const [consent, setConsent] = useState(false);
  const [selected, setSelected] = useState<GoogleImportField[]>([]);
  const [message, setMessage] = useState("");
  return (
    <>
      <div className="grid gap-xs rounded-lg border border-border bg-secondary p-md text-sm text-muted-foreground [&_h3]:font-semibold [&_h3]:text-foreground">
        <h3>What MyDevStudio can read</h3>
        <p>
          We read only the Google profile categories you choose. Your MyDevStudio sign-in stays the
          same, and Gmail messages and contacts stay private.
        </p>
        <p>
          Location uses only city, region and country, even if the permission includes an address.
          MyDevStudio receives a one-time access token to read your profile for this request.
        </p>
      </div>
      {state.checking && <p role="status">Checking Google import…</p>}
      {!state.checking && !state.clientId && (
        <p>Google import needs site configuration. You can still enter your details manually.</p>
      )}
      <fieldset
        className="grid min-w-0 gap-sm [&_legend]:mb-sm [&_legend]:font-semibold"
        disabled={state.busy || !state.clientId}
      >
        <legend>Details to request from Google</legend>
        <div className="grid gap-sm sm:grid-cols-2">
          {googleProfileCategories.map((category) => (
            <Label
              className="min-h-10 rounded-md border border-border p-sm has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/10"
              key={category}
            >
              <Checkbox
                checked={categories.includes(category)}
                onCheckedChange={(checked) => {
                  state.setReview(null);
                  setSelected([]);
                  setCategories(
                    checked === true
                      ? [...categories, category]
                      : categories.filter((item) => item !== category),
                  );
                }}
              />{" "}
              {googleProfilePermissions[category].label}
            </Label>
          ))}
        </div>
        <Label className="mt-md border-t border-border pt-md">
          <Checkbox
            checked={consent}
            onCheckedChange={(checked) => {
              setConsent(checked === true);
              if (checked === true && !state.oauth) state.prepare();
            }}
          />{" "}
          Let MyDevStudio read my selected Google profile details for review.
        </Label>
      </fieldset>
      {state.preparing && <p role="status">Preparing Google permission screen…</p>}
      <div className="flex flex-wrap gap-sm [&_button]:h-auto [&_button]:whitespace-normal">
        {consent && !state.oauth && !state.preparing && state.clientId && (
          <Button onClick={state.prepare} type="button" variant="outline">
            Retry Google setup
          </Button>
        )}
        <Button
          disabled={!consent || !state.oauth || !state.clientId || !categories.length || state.busy}
          onClick={() => {
            setMessage("");
            setSelected([]);
            state.connect(categories);
          }}
          type="button"
        >
          Read selected Google details
        </Button>
        {(state.busy || state.review) && (
          <Button
            onClick={() => {
              state.cancel();
              setSelected([]);
            }}
            type="button"
            variant="outline"
          >
            Cancel Google import
          </Button>
        )}
      </div>
      {state.busy && (
        <p role="status">
          Complete Google's permission screen, then review the shared details here.
        </p>
      )}
      {state.error && <p role="alert">{state.error}</p>}
      {message && <p role="status">{message}</p>}
      {state.review && (
        <GoogleImportReview
          onApply={() => {
            if (!state.review) return;
            onChange(applyGoogleProfile(profile, state.review, selected));
            state.setReview(null);
            setSelected([]);
            setMessage(
              "Applied selected details to your draft. Review them, then Save changes when ready.",
            );
          }}
          onChange={state.setReview}
          onSelect={setSelected}
          profile={profile}
          review={state.review}
          selected={selected}
        />
      )}
      <p className="text-sm text-muted-foreground">
        Google may have only some of these details. You can skip import or revoke access in your
        Google account. Previously saved details stay in your portfolio until you remove them.
      </p>
    </>
  );
}
