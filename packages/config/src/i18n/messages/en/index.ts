import { type AppearanceMessages, appearanceEn } from "./appearance";
import { type CalendarMessages, calendarEn } from "./calendar";
import { type ChatMessages, chatEn } from "./chat";
import { type FitnessMessages, fitnessEn } from "./fitness";
import { type HomeMessages, homeEn } from "./home";
import { type LegalMessages, legalEn } from "./legal";
import { type LoginMessages, loginEn } from "./login";
import { type PagesMessages, pagesEn } from "./pages";
import { type SectionsMessages, sectionsEn } from "./sections";
import { type StudioMessages, studioEn } from "./studio";

export const en = {
  appearance: appearanceEn,
  calendar: calendarEn,
  chat: chatEn,
  fitness: fitnessEn,
  home: homeEn,
  legal: legalEn,
  login: loginEn,
  pages: pagesEn,
  sections: sectionsEn,
  studio: studioEn,
};

export type Messages = {
  appearance: AppearanceMessages;
  calendar: CalendarMessages;
  chat: ChatMessages;
  fitness: FitnessMessages;
  home: HomeMessages;
  legal: LegalMessages;
  login: LoginMessages;
  pages: PagesMessages;
  sections: SectionsMessages;
  studio: StudioMessages;
};
