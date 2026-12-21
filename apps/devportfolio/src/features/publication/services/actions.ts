import {
  changePublicationAction,
  changePublicationScheduleAction,
  loadPublicationAction,
  loadPublicationScheduleAction,
} from "../../../app/[username]/edit/actions";

export const publicationActions = {
  change: changePublicationAction,
  changeSchedule: changePublicationScheduleAction,
  load: loadPublicationAction,
  loadSchedule: loadPublicationScheduleAction,
};
