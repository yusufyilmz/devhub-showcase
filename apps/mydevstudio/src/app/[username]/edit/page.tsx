import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { StudioProfileEditor } from "@/features/pageforge/portfolios/editor/StudioProfileEditor";
import { ReviewSection } from "@/features/pageforge/portfolios/review-section";
import { loadPendingPortfolioReviews } from "@/features/reviews/services/get-service";

import { readWorkspaceSnapshot, requireWorkspace } from "../../../features/auth/services/get-auth";
import {
  assistantProposeAction,
  assistantStatusAction,
  changePublicationAction,
  changePublicationScheduleAction,
  cvImportExtractAction,
  cvImportStatusAction,
  googleProfileSetupAction,
  importGoogleProfileAction,
  interviewPrepAction,
  listProfileHistoryAction,
  loadCvLibraryAction,
  loadPublicationAction,
  loadPublicationScheduleAction,
  loadSectionLibraryAction,
  profileKnowledgeAction,
  readProfileRevisionAction,
  saveCvLibraryAction,
  saveProfileAction,
  saveSectionLibraryAction,
  submitPortfolioReviewAction,
} from "./actions";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Edit your CV",
};
export default async function EditCvPage({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams?: Promise<{ tab?: string | string[]; view?: string }>;
}) {
  const { username } = await params;
  const query = await searchParams;
  const initiallyArranging = query?.view === "arrange";
  let workspace: Awaited<ReturnType<typeof requireWorkspace>>;
  try {
    workspace = await requireWorkspace();
  } catch {
    redirect("/login");
  }
  const snapshot = await readWorkspaceSnapshot();
  if (!snapshot || snapshot.username !== username) notFound();
  const canModerate = snapshot.id === "main";
  const openReviews = canModerate && query?.tab === "reviews";
  return (
    <StudioProfileEditor
      assistantActions={{
        interviewPrep: interviewPrepAction,
        propose: assistantProposeAction,
        status: assistantStatusAction,
      }}
      cvLibrary={{ load: loadCvLibraryAction, save: saveCvLibraryAction }}
      initial={snapshot}
      initiallyArranging={initiallyArranging}
      initialTab={openReviews ? "Reviews" : query?.tab === "sections" ? "Sections" : "Profile"}
      portfolioActions={{
        cvImport: { extract: cvImportExtractAction, status: cvImportStatusAction },
        google: { importProfile: importGoogleProfileAction, setup: googleProfileSetupAction },
        history: { list: listProfileHistoryAction, read: readProfileRevisionAction },
        profile: { knowledge: profileKnowledgeAction, save: saveProfileAction },
        publication: { change: changePublicationAction, load: loadPublicationAction },
        schedule: { change: changePublicationScheduleAction, load: loadPublicationScheduleAction },
      }}
      reviews={
        canModerate ? (
          <ReviewSection
            handleReview={submitPortfolioReviewAction}
            reviews={await loadPendingPortfolioReviews()}
          />
        ) : undefined
      }
      sectionLibrary={{ load: loadSectionLibraryAction, save: saveSectionLibraryAction }}
      user={{
        id: workspace.user.id,
        name: snapshot.profile.name,
        ...(workspace.user.email ? { email: workspace.user.email } : {}),
      }}
    />
  );
}
