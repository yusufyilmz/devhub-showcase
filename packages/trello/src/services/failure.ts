import { TRELLO_ERRORS } from "../constants";
import type { TrelloApiResponse } from "../types";

/** Turns a failed Trello request into the response every service returns. */
export function trelloFailure(
  error: unknown,
  defaultMessage: string,
  notFound: string = TRELLO_ERRORS.NOT_FOUND,
): TrelloApiResponse<never> {
  let errorMessage = defaultMessage;

  if (error instanceof Error) {
    if (error.message.includes("401")) {
      errorMessage = TRELLO_ERRORS.INVALID_CREDENTIALS;
    } else if (error.message.includes("403")) {
      errorMessage = TRELLO_ERRORS.INSUFFICIENT_PERMISSIONS;
    } else if (error.message.includes("404")) {
      errorMessage = notFound;
    } else if (error.message.includes("429")) {
      errorMessage = TRELLO_ERRORS.RATE_LIMITED;
    }
  }

  return { error: errorMessage, message: defaultMessage, success: false };
}
