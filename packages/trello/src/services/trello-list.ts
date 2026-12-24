import { urls } from "@internal/config/urls";

import { TRELLO_ERRORS, TRELLO_SUCCESS_MESSAGES } from "../constants";
// Trello List Operations
import type { TrelloApiResponse, TrelloCard, TrelloList } from "../types";
import { trelloFailure } from "./failure";
import type { TrelloClient } from "./trello-client";

export class TrelloListService {
  constructor(private client: TrelloClient) {}

  // Get a specific list
  async getList(listId: string): Promise<TrelloApiResponse<TrelloList>> {
    try {
      const list = await this.client.makeRequest<TrelloList>("GET", urls.trello.list(listId));

      return {
        data: list,
        message: "List retrieved successfully",
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_NOT_FOUND, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Create a new list on a board
  async createList(
    boardId: string,
    name: string,
    pos?: string | number,
  ): Promise<TrelloApiResponse<TrelloList>> {
    try {
      const list = await this.client.makeRequest<TrelloList>(
        "POST",
        urls.trello.boardLists(boardId),
        {
          query: {
            name,
            pos: pos || "bottom",
          },
        },
      );

      return {
        data: list,
        message: TRELLO_SUCCESS_MESSAGES.LIST_CREATED,
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_CREATION_FAILED, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Update a list
  async updateList(
    listId: string,
    updates: Partial<TrelloList>,
  ): Promise<TrelloApiResponse<TrelloList>> {
    try {
      const list = await this.client.makeRequest<TrelloList>("PUT", urls.trello.list(listId), {
        data: updates,
      });

      return {
        data: list,
        message: TRELLO_SUCCESS_MESSAGES.LIST_UPDATED,
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_UPDATION_FAILED, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Rename a list
  async renameList(listId: string, name: string): Promise<TrelloApiResponse<TrelloList>> {
    try {
      const list = await this.client.makeRequest<TrelloList>("PUT", urls.trello.listName(listId), {
        query: { value: name },
      });

      return {
        data: list,
        message: TRELLO_SUCCESS_MESSAGES.LIST_UPDATED,
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_UPDATION_FAILED, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Archive a list
  async archiveList(listId: string): Promise<TrelloApiResponse<TrelloList>> {
    try {
      const list = await this.client.makeRequest<TrelloList>(
        "PUT",
        urls.trello.listClosed(listId),
        {
          query: { value: true },
        },
      );

      return {
        data: list,
        message: "List archived successfully",
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_UPDATION_FAILED, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Move list to different board
  async moveListToBoard(listId: string, boardId: string): Promise<TrelloApiResponse<TrelloList>> {
    try {
      const list = await this.client.makeRequest<TrelloList>(
        "PUT",
        urls.trello.listIdBoard(listId),
        {
          query: { value: boardId },
        },
      );

      return {
        data: list,
        message: "List moved successfully",
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_UPDATION_FAILED, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Get cards in a list
  async getCardsInList(listId: string): Promise<TrelloApiResponse<TrelloCard[]>> {
    try {
      const cards = await this.client.makeRequest<TrelloCard[]>(
        "GET",
        urls.trello.listCards(listId),
      );

      return {
        data: cards,
        message: "Cards retrieved successfully",
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_NOT_FOUND, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Get cards in list with filters
  async getCardsInListWithFilter(
    listId: string,
    filter: "all" | "closed" | "none" | "open" | "visible" = "open",
  ): Promise<TrelloApiResponse<TrelloCard[]>> {
    try {
      const cards = await this.client.makeRequest<TrelloCard[]>(
        "GET",
        urls.trello.listCardsFilter(listId, filter),
      );

      return {
        data: cards,
        message: "Cards retrieved successfully",
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_NOT_FOUND, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Move all cards from one list to another
  async moveAllCards(
    fromListId: string,
    toListId: string,
    boardId: string,
  ): Promise<TrelloApiResponse<any>> {
    try {
      const result = await this.client.makeRequest(
        "POST",
        urls.trello.listMoveAllCards(fromListId),
        {
          query: {
            idBoard: boardId,
            idList: toListId,
          },
        },
      );

      return {
        data: result,
        message: "All cards moved successfully",
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_UPDATION_FAILED, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }

  // Archive all cards in a list
  async archiveAllCards(listId: string): Promise<TrelloApiResponse<any>> {
    try {
      const result = await this.client.makeRequest("POST", urls.trello.listArchiveAllCards(listId));

      return {
        data: result,
        message: "All cards archived successfully",
        success: true,
      };
    } catch (error) {
      return trelloFailure(error, TRELLO_ERRORS.LIST_UPDATION_FAILED, TRELLO_ERRORS.LIST_NOT_FOUND);
    }
  }
}
