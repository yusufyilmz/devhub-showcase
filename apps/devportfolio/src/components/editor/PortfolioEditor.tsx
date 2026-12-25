"use client";

import { type ReactNode, useDeferredValue, useState } from "react";

import {
  BriefcaseBusiness,
  Columns2,
  Eye,
  FileClock,
  FileText,
  FolderKanban,
  GraduationCap,
  Languages,
  ListOrdered,
  Palette,
  PanelsTopLeft,
  PlusSquare,
  Redo2,
  Send,
  Settings2,
  Undo2,
  UserRound,
  Wrench,
} from "lucide-react";

import { AppearanceEditor } from "@internal/pageforge/portfolio/appearance";
import { DraftPreviewPane } from "@internal/pageforge/portfolio/editor";
import { FieldVisibilityEditor } from "@internal/pageforge/portfolio/field-visibility";
import { LanguageSettingsEditor } from "@internal/pageforge/portfolio/language-settings";
import { ResponsivePortfolioPreview } from "@internal/pageforge/portfolio/preview";
import {
  CustomSectionsEditor,
  EducationEditor,
  ExperienceEditor,
  LanguagesEditor,
  ProjectsEditor,
  SectionOrderEditor,
  SectionSettingsEditor,
  SkillsEditor,
} from "@internal/pageforge/portfolio/section-editors";
import { PortfolioLayoutEditor } from "@internal/pageforge/portfolio/templates";
import { editCvPath } from "@internal/types";
import { Button } from "@mystudio/ui/button";
import { ProfileFields } from "@mystudio/ui/cv-fields";
import { DraftRecovery } from "@mystudio/ui/draft-recovery";
import { EditorWorkspace } from "@mystudio/ui/editor-workspace";
import { Input } from "@mystudio/ui/input";
import { useIsMobile } from "@mystudio/ui/is-mobile";
import { Label } from "@mystudio/ui/label";

import { type DraftProps, useDraft } from "@/hooks/editor/useDraft";

import { previewWebsite } from "./preview";

const icons = {
  Appearance: Palette,
  "Custom sections": PlusSquare,
  Education: GraduationCap,
  Experience: BriefcaseBusiness,
  "Field visibility": Eye,
  "Language settings": Settings2,
  Languages,
  Layout: Columns2,
  PDF: FileText,
  Profile: UserRound,
  Projects: FolderKanban,
  Publishing: Send,
  "Revision history": FileClock,
  "Section display": PanelsTopLeft,
  "Section order": ListOrdered,
  Skills: Wrench,
};
type Tab = keyof typeof icons;
const groups = [
  {
    items: ["Profile", "Experience", "Projects", "Education", "Skills", "Languages"],
    label: "Content",
  },
  {
    items: ["Layout", "Appearance", "Section order", "Section display", "Custom sections"],
    label: "Design",
  },
  {
    items: ["PDF", "Language settings", "Field visibility", "Revision history", "Publishing"],
    label: "Outputs",
  },
] satisfies { label: string; items: Tab[] }[];
const editors = {
  Appearance: AppearanceEditor,
  "Custom sections": CustomSectionsEditor,
  Education: EducationEditor,
  Experience: ExperienceEditor,
  "Field visibility": FieldVisibilityEditor,
  "Language settings": LanguageSettingsEditor,
  Languages: LanguagesEditor,
  Layout: PortfolioLayoutEditor,
  Projects: ProjectsEditor,
  "Section display": SectionSettingsEditor,
  "Section order": SectionOrderEditor,
  Skills: SkillsEditor,
};

type EditorProps = DraftProps & {
  publicOrigin: string;
  tools: Record<"pdf" | "history" | "publish", (state: ReturnType<typeof useDraft>) => ReactNode>;
};

function draftPanel(
  tab: Tab,
  state: ReturnType<typeof useDraft>,
  tools: EditorProps["tools"],
  tr: boolean,
) {
  const { draft, setDraft, username, setUsername } = state;
  if (tab === "Profile")
    return (
      <ProfileFields
        onChange={(key, value) => setDraft({ ...draft, [key]: value })}
        value={draft}
      />
    );
  if (tab === "Publishing")
    return (
      <div className="grid gap-sm">
        <Label htmlFor="username">{tr ? "Kullanıcı adı" : "Username"}</Label>
        <Input
          id="username"
          maxLength={50}
          minLength={3}
          onChange={(event) => setUsername(event.target.value.toLowerCase())}
          value={username}
        />
        {tools.publish(state)}
      </div>
    );
  if (tab === "PDF") return tools.pdf(state);
  if (tab === "Revision history") return tools.history(state);
  const Panel = editors[tab];
  return <Panel onChange={setDraft} profile={draft} />;
}

const editorCopy = {
  en: {
    edit: "Edit",
    preview: "Preview",
    redo: "Redo",
    review: "Review and publish",
    revision: "Revision",
    save: "Save changes",
    saved: "Saved privately",
    signOut: "Sign out",
    studio: "Open Studio tools",
    title: "Portfolio editor",
    undo: "Undo",
    unsaved: "Unsaved changes",
  },
  tr: {
    edit: "Düzenle",
    preview: "Önizle",
    redo: "Yinele",
    review: "İncele ve yayınla",
    revision: "Sürüm",
    save: "Değişiklikleri kaydet",
    saved: "Gizli olarak kaydedildi",
    signOut: "Çıkış yap",
    studio: "Studio araçlarını aç",
    title: "Portfolyo düzenleyici",
    undo: "Geri al",
    unsaved: "Kaydedilmemiş değişiklikler",
  },
};

export function PortfolioEditor(props: EditorProps) {
  const state = useDraft(props);
  const { draft, busy, dirty, canSave, saved, save, recovery, error, signOut } = state;
  const mobile = useIsMobile();
  const copy = editorCopy[props.lang];
  const [tab, setTab] = useState<Tab>("Profile");
  const [view, setView] = useState<"edit" | "preview">("edit");
  const previewDraft = useDeferredValue(draft);
  const handle = saved.username ?? "";
  const showRecovery = !!recovery.candidate || recovery.stale || recovery.status === "failed";
  const preview = (
    <DraftPreviewPane
      downloadHref={`/api/cv?profileId=${encodeURIComponent(saved.id)}&revision=${saved.revision}`}
      profile={previewDraft}
      showSavedDownload={!dirty && !showRecovery}
    >
      <ResponsivePortfolioPreview appearance={previewDraft.appearance} initiallyOpen>
        {previewWebsite(previewDraft, handle, saved.id === "main")}
      </ResponsivePortfolioPreview>
    </DraftPreviewPane>
  );

  return (
    <div className="studio-editor [&_.editor-workspace-body]:p-sm md:[&_.editor-workspace-body]:p-md [&_.editor-workspace-toolbar]:min-h-12 [&_.editor-workspace-toolbar]:py-xs">
      <EditorWorkspace
        actions={
          <>
            <Button
              href={props.publicOrigin + editCvPath(handle)}
              rel="noopener noreferrer"
              target="_blank"
              variant="subtle"
            >
              {copy.studio}
            </Button>
            <form action="/logout" method="post" onSubmit={signOut}>
              <Button type="submit" variant="subtle">
                {copy.signOut}
              </Button>
            </form>
          </>
        }
        active={tab}
        disabled={busy}
        groups={groups}
        heading={
          <header className="flex flex-wrap items-center justify-between gap-sm py-xs">
            <div>
              <h1 className="text-xl font-semibold tracking-tight">{copy.title}</h1>
              <p className="text-sm text-muted-foreground" role="status">
                {dirty ? copy.unsaved : copy.saved} · {copy.revision} {saved.revision}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-xs">
              <Button
                aria-label={copy.undo}
                disabled={busy || !state.canUndo}
                onClick={state.undo}
                presentation="icon"
                variant="ghost"
              >
                <Undo2 aria-hidden />
              </Button>
              <Button
                aria-label={copy.redo}
                disabled={busy || !state.canRedo}
                onClick={state.redo}
                presentation="icon"
                variant="ghost"
              >
                <Redo2 aria-hidden />
              </Button>
              <Button
                onClick={() => setView(view === "edit" ? "preview" : "edit")}
                variant="outline"
              >
                {view === "edit" ? copy.preview : copy.edit}
              </Button>
              <Button
                disabled={busy}
                onClick={() => {
                  setTab("Publishing");
                  setView("edit");
                }}
                variant="outline"
              >
                {copy.review}
              </Button>
              <Button disabled={!canSave} loading={busy} onClick={save}>
                {copy.save}
              </Button>
            </div>
          </header>
        }
        locked
        mobile={mobile}
        notice={
          <div className="px-md">
            {showRecovery && <DraftRecovery disabled={busy} recovery={recovery} />}
            {error && (
              <p className="py-sm text-destructive" role="alert">
                {error}
              </p>
            )}
          </div>
        }
        onNavigate={(next) => {
          if (Object.hasOwn(icons, next)) setTab(next as Tab);
        }}
        onViewChange={setView}
        preview={view === "preview" ? preview : null}
        sectionIcons={icons}
        username={handle}
        view={view}
      >
        <div className="grid min-w-0 items-start gap-lg xl:grid-cols-[minmax(0,1.15fr)_minmax(26rem,1fr)]">
          <div className="sticky top-md hidden max-h-[85dvh] min-w-0 overflow-auto rounded-xl border border-border bg-background p-sm xl:block">
            {!mobile && preview}
          </div>
          <fieldset
            className="editor-body min-w-0 [&_h2]:text-lg [&_h2]:font-semibold [&_h2+p]:mb-md [&_h2+p]:text-sm [&_h2+p]:text-muted-foreground"
            disabled={busy || !!recovery.candidate}
            key={tab}
          >
            <legend className="sr-only">{tab}</legend>
            {draftPanel(tab, state, props.tools, props.lang === "tr")}
          </fieldset>
        </div>
      </EditorWorkspace>
    </div>
  );
}
