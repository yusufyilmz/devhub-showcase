"use client";
import { useState } from "react";

import { Check, LockKeyhole } from "lucide-react";

import { applyCvDraft, type CvImportGroup, cvImportGroups } from "@internal/lib/services/cv-import";
import { type PortfolioProfile, portfolioTypes } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { DraftRecovery } from "@mydevstudio/ui/portfolio";

import { type DraftProps, useDraft } from "../../editor/hooks/use-draft";
import { readImport } from "../services/setup-draft";

const labels = {
  about: ["About", "Hakkında"],
  education: ["Education", "Eğitim"],
  experiences: ["Experience", "Deneyim"],
  languages: ["Languages", "Diller"],
  personal: ["Profile", "Profil"],
  projects: ["Projects", "Projeler"],
  skills: ["Skills", "Yetenekler"],
};
const layouts = {
  consultant: "Danışman",
  creator: "İçerik üreticisi",
  designer: "Tasarımcı",
  engineer: "Mühendis",
  minimal: "Minimal",
  trainer: "Eğitmen",
};

function summary(profile: PortfolioProfile) {
  return {
    about: profile.about,
    education: profile.education.map((item) =>
      [item.institution, item.degree, item.field, item.start, item.end, item.url]
        .filter(Boolean)
        .join(" · "),
    ),
    experiences: profile.experiences.map((item) =>
      [item.position, item.company, item.companyUrl, item.start, item.end, ...item.achievements]
        .filter(Boolean)
        .join(" · "),
    ),
    languages: profile.languages.map((item) => [item.language, item.proficiency].join(" · ")),
    personal: [
      profile.name,
      profile.title,
      profile.location,
      profile.summary,
      profile.email,
      profile.phone,
      profile.website,
      profile.github,
      profile.linkedin,
    ].filter(Boolean),
    projects: profile.projects.map((item) =>
      [
        item.name,
        item.company,
        item.description,
        ...item.skills,
        item.url,
        item.sourceUrl,
        item.coverImage,
      ]
        .filter(Boolean)
        .join(" · "),
    ),
    skills: Object.entries(profile.skills).map(([name, items]) => [name, ...items].join(" · ")),
  };
}

function detailsForm({
  draft,
  setDraft,
  username,
  setUsername,
  tr,
  disabled,
}: Pick<ReturnType<typeof useDraft>, "draft" | "setDraft" | "username" | "setUsername"> & {
  tr: boolean;
  disabled: boolean;
}) {
  return (
    <fieldset className="grid min-w-0 items-start gap-md lg:grid-cols-2" disabled={disabled}>
      <legend className="sr-only">{tr ? "Portfolyo bilgileri" : "Portfolio details"}</legend>
      <Card className="min-w-0" title={tr ? "Tanıtım" : "Introduce yourself"} type="elevated">
        <Label htmlFor="full-name">{tr ? "Ad soyad" : "Full name"}</Label>
        <Input
          density="comfortable"
          id="full-name"
          maxLength={200}
          onChange={(event) => setDraft({ ...draft, name: event.target.value })}
          required
          value={draft.name}
        />
        <Label htmlFor="professional-title">{tr ? "Mesleki unvan" : "Professional title"}</Label>
        <Input
          density="comfortable"
          id="professional-title"
          maxLength={200}
          onChange={(event) => setDraft({ ...draft, title: event.target.value })}
          required
          value={draft.title}
        />
        <Label htmlFor="username">{tr ? "Kullanıcı adı" : "Username"}</Label>
        <Input
          autoCapitalize="none"
          density="comfortable"
          id="username"
          maxLength={50}
          minLength={3}
          onChange={(event) => setUsername(event.target.value.toLowerCase())}
          required
          value={username}
        />
        <p className="text-sm text-muted-foreground">
          {tr
            ? "3–50 karakter. Küçük harf, rakam ve kısa çizgi kullanın."
            : "Use 3–50 lowercase letters, numbers or single hyphens."}
        </p>
      </Card>
      <Card className="min-w-0" pattern="grid" title={tr ? "Düzen seçin" : "Choose a layout"}>
        <div className="grid grid-cols-2 gap-sm">
          {portfolioTypes.map(({ id, name }) => (
            <Button
              aria-pressed={draft.portfolioType === id}
              className="h-auto min-h-14 whitespace-normal"
              key={id}
              onClick={() => setDraft({ ...draft, portfolioType: id })}
              type="button"
              variant={draft.portfolioType === id ? "default" : "outline"}
            >
              {draft.portfolioType === id && <Check aria-hidden className="size-4" />}
              {tr ? layouts[id] : name}
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {tr
            ? "Düzeni ve CV biçimini daha sonra ayrı ayrı değiştirebilirsiniz."
            : portfolioTypes.find((item) => item.id === draft.portfolioType)?.description}
        </p>
      </Card>
    </fieldset>
  );
}

export function Setup(props: DraftProps & { layout?: string }) {
  const { lang } = props;
  const tr = lang === "tr";
  const { draft, setDraft, username, setUsername, canSave, busy, save, signOut, error, recovery } =
    useDraft({ ...props, setup: true });
  const [importError, setImportError] = useState(false);
  const [reading, setReading] = useState(false);
  const [candidate, setCandidate] = useState<PortfolioProfile>();
  const [groups, setGroups] = useState<CvImportGroup[]>([]);
  const details = candidate ? summary(candidate) : null;
  const blocked = reading || !!candidate || !!recovery.candidate || busy;
  const ready = Boolean(draft.name.trim() && draft.title.trim() && username.trim() && !blocked);

  function reviewSelection() {
    if (!candidate || !details) return null;
    return (
      <>
        <h2 className="font-semibold">
          {tr ? "Değiştirilecek alanları seçin" : "Review the details to replace"}
        </h2>
        <p className="text-sm text-muted-foreground">
          {tr
            ? "İçe aktarılan projeler gizlidir. Taslağınız otomatik kaydedilmez."
            : "Imported projects start hidden. Applying these details does not save or publish."}
        </p>
        <div className="grid max-h-80 gap-sm overflow-auto p-1">
          {cvImportGroups
            .filter((key) => details[key].length)
            .map((key) => (
              <div className="grid min-w-0 gap-xs" key={key}>
                <Button
                  aria-pressed={groups.includes(key)}
                  className="justify-self-start"
                  onClick={() =>
                    setGroups(
                      groups.includes(key) ? groups.filter((k) => k !== key) : [...groups, key],
                    )
                  }
                  type="button"
                  variant={groups.includes(key) ? "default" : "outline"}
                >
                  {labels[key][tr ? 1 : 0]}
                </Button>
                <p className="whitespace-pre-line text-sm text-muted-foreground [overflow-wrap:anywhere]">
                  {details[key].join("\n")}
                </p>
              </div>
            ))}
        </div>
        <div className="flex flex-wrap gap-sm">
          <Button
            disabled={!groups.length}
            onClick={() => {
              const reviewed = applyCvDraft(draft, candidate, groups);
              if (groups.includes("projects") && !groups.includes("experiences")) {
                reviewed.projects = reviewed.projects.map((project) => ({
                  ...project,
                  experienceId: null,
                }));
              }
              setDraft(reviewed);
              setCandidate(undefined);
            }}
            type="button"
          >
            {tr ? "Seçilen bilgileri uygula" : "Apply selected details"}
          </Button>
          <Button onClick={() => setCandidate(undefined)} type="button" variant="outline">
            {tr ? "İçe aktarmayı iptal et" : "Cancel import"}
          </Button>
        </div>
      </>
    );
  }

  async function review(file: File) {
    setImportError(false);
    setReading(true);
    setCandidate(undefined);
    try {
      const profile = await readImport(file);
      const data = summary(profile);
      setGroups(cvImportGroups.filter((key) => data[key].length));
      setCandidate(profile);
    } catch {
      setImportError(true);
    } finally {
      setReading(false);
    }
  }

  return (
    <main className="mx-auto grid min-h-svh max-w-5xl content-center gap-lg px-md py-xl">
      <header className="flex flex-wrap items-center justify-between gap-sm">
        <strong>MyDevPortfolio</strong>
        <form action="/logout" method="post" onSubmit={signOut}>
          <Button type="submit" variant="subtle">
            {tr ? "Çıkış yap" : "Sign out"}
          </Button>
        </form>
      </header>
      <div className="grid gap-xs">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {tr ? "Portfolyonuzu oluşturun" : "Create your portfolio"}
        </h1>
        <p className="text-muted-foreground">
          {tr
            ? "İlk taslağınızı kaydedin. Yayınlamadan önce web sitenizi ve CV’nizi ayrı ayrı inceleyebilirsiniz."
            : "Save a private draft, then review your website and CV separately before publishing."}
        </p>
      </div>
      {(recovery.candidate || recovery.stale || recovery.status === "failed") && (
        <DraftRecovery disabled={busy} recovery={recovery} />
      )}
      <form
        className="grid gap-md"
        onSubmit={async (event) => {
          event.preventDefault();
          if (ready) await save();
        }}
      >
        {detailsForm({
          disabled: blocked,
          draft,
          setDraft,
          setUsername,
          tr,
          username,
        })}
        <Card className="min-w-0" type="outline">
          <Label htmlFor="import">
            {tr ? "Portfolyo JSON dosyası içe aktar" : "Import a portfolio JSON file"}
          </Label>
          <p className="text-sm text-muted-foreground">
            {tr
              ? "İsteğe bağlı. En fazla 250 KB. Seçtikleriniz yalnızca onayınızla uygulanır."
              : "Optional. Use a MyDevStudio portfolio document up to 250 KB. Review it here before applying any changes."}
          </p>
          <Input
            accept=".json,application/json"
            disabled={busy || reading || !!recovery.candidate}
            id="import"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) await review(file);
            }}
            type="file"
          />
          {importError && (
            <p role="alert">
              {tr
                ? "Geçersiz dosya. Bilgilerinizi elle girebilirsiniz."
                : "Invalid portfolio file. You can continue manually."}
            </p>
          )}
          {reviewSelection()}
        </Card>
        {error && (
          <p className="text-destructive" role="alert">
            {error}
          </p>
        )}
        <Button
          className="justify-self-end"
          disabled={!canSave || !ready}
          loading={busy}
          startIcon={<LockKeyhole aria-hidden />}
          type="submit"
        >
          {tr ? "Gizli taslağı kaydet" : "Save private draft"}
        </Button>
      </form>
    </main>
  );
}
