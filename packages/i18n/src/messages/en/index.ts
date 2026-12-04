import { type CalendarMessages, calendarEn } from "./calendar";
import { type ChatMessages, chatEn } from "./chat";
import { type HomeMessages, homeEn } from "./home";
import { type LoginMessages, loginEn } from "./login";
import { type PagesMessages, pagesEn } from "./pages";
import { type SectionsMessages, sectionsEn } from "./sections";
import { type StudioMessages, studioEn } from "./studio";

export const en = {
  calendar: calendarEn,
  chat: chatEn,
  home: homeEn,
  login: loginEn,
  pages: pagesEn,
  sections: sectionsEn,
  studio: studioEn,
};

export type Messages = {
  calendar: CalendarMessages;
  chat: ChatMessages;
  home: HomeMessages;
  login: LoginMessages;
  pages: PagesMessages;
  sections: SectionsMessages;
  studio: StudioMessages;
};
