"use client";

import { useState } from "react";

import {
  createEmptyProfile,
  type PortfolioProfile,
  type PortfolioType,
  portfolioTypes,
} from "@internal/types";
import { CreatePortfolioForm } from "@mydevstudio/ui/portfolio/controls";

function errorMessage(reason: unknown) {
  return reason instanceof Error ? reason.message : "Could not process the portfolio.";
}
export function CreatePortfolio({
  createAction,
  onCreated,
}: {
  createAction: (body: string) => Promise<{ id: string } | { error: string }>;
  onCreated: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const [type, setType] = useState<PortfolioType>("designer");
  const [imported, setImported] = useState<PortfolioProfile | null>(null);
  const [error, showError] = useState("");
  const [busy, setBusy] = useState(false);
  async function readImport(file: File | undefined) {
    if (!file) return;
    try {
      if (file.size > 250000) throw new Error("The import must be smaller than 250 KB.");
      const input = JSON.parse(await file.text());
      const profile = input.profile ?? input;
      if (typeof profile.name !== "string")
        throw new Error("Choose a portfolio profile JSON file.");
      setImported(profile);
      setName(profile.name);
      setEmail(profile.email ?? "");
      setType(profile.portfolioType ?? "designer");
      if (typeof input.username === "string") setUsername(input.username);
      showError("");
    } catch (reason) {
      showError(errorMessage(reason));
    }
  }

  async function create(event: React.FormEvent) {
    event.preventDefault();
    showError("");
    setBusy(true);
    try {
      const base = imported ?? createEmptyProfile({ email: email || "pending@example.com" });
      const profile = {
        ...base,
        email: email || "pending@example.com",
        name,
        portfolioType: type,
        templateChosen: true,
      };
      const body = JSON.stringify({ profile, username });
      const result = await createAction(body);
      if ("error" in result) throw new Error(result.error);
      onCreated(result.id);
    } catch (reason) {
      showError(reason instanceof Error ? reason.message : "Could not create the portfolio.");
      setBusy(false);
    }
  }
  return (
    <CreatePortfolioForm
      busy={busy}
      email={email}
      error={error}
      importedName={imported?.name}
      layout={type}
      name={name}
      onClearImport={() => setImported(null)}
      onEmailChange={setEmail}
      onImport={readImport}
      onLayoutChange={setType}
      onNameChange={setName}
      onSubmit={create}
      onUsernameChange={(value) => setUsername(value.toLowerCase())}
      options={portfolioTypes}
      username={username}
    />
  );
}
