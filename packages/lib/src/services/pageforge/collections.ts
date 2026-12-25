import { discoveryClient } from "../../db/supabase";
import {
  PageForgeCollectionRepository,
  readPageForgeCollection as readCollection,
} from "../../repositories/pageforge/collections";
import { requirePageForgeSession } from "./session";

/** Site collections */
export async function getPageForgeCollections() {
  const { client } = await requirePageForgeSession();
  const collections = new PageForgeCollectionRepository(client);
  return {
    list: collections.list.bind(collections),
    save: collections.save.bind(collections),
    saveEntry: collections.saveEntry.bind(collections),
  };
}

export async function readPageForgeCollection(
  handle: string,
  slug: string,
  entry: string | undefined,
  filter: string,
  page: number,
) {
  const client = discoveryClient();
  return client ? readCollection(client, handle, slug, entry, filter, page) : null;
}
