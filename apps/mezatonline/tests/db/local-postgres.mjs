import { defaultTestDatabaseUrl } from "@shared/env/mezatonline-test";
import postgres from "postgres";

export { defaultTestDatabaseUrl };

const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);

export function assertLocalTestDatabase(url = defaultTestDatabaseUrl()) {
  const hostname = new URL(url).hostname;
  if (!LOCAL_HOSTS.has(hostname)) {
    throw new Error(`Tests may only run against local Postgres (got ${hostname})`);
  }
}

function formatCell(value) {
  if (value === true) {
    return "t";
  }
  if (value === false) {
    return "f";
  }
  if (value === null || value === undefined) {
    return "";
  }
  if (typeof value === "bigint") {
    return value.toString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}

function formatRows(rows) {
  if (!rows?.length) {
    return "";
  }
  const keys = Object.keys(rows[0]);
  if (keys.length === 1) {
    return rows.map((row) => formatCell(row[keys[0]])).join("\n");
  }
  return rows.map((row) => keys.map((key) => formatCell(row[key])).join("|")).join("\n");
}

function lastResultSet(result) {
  if (!Array.isArray(result)) {
    return [];
  }
  if (result.length === 0) {
    return [];
  }
  if (!Array.isArray(result[0])) {
    return result;
  }
  for (let index = result.length - 1; index >= 0; index -= 1) {
    const set = result[index];
    if (Array.isArray(set) && set.length > 0) {
      return set;
    }
  }
  return [];
}

function formatResult(result) {
  return formatRows(lastResultSet(result));
}

function formatError(error) {
  const parts = [];
  if (error instanceof Error) {
    parts.push(error.message);
    if ("detail" in error && error.detail) {
      parts.push(error.detail);
    }
    if ("hint" in error && error.hint) {
      parts.push(error.hint);
    }
  } else {
    parts.push(String(error));
  }
  return parts.filter(Boolean).join("\n");
}

/**
 * Persistent local Postgres client for db Vitest suites (psql -XqAt compatible output).
 */
export function createLocalPostgres(databaseUrl = defaultTestDatabaseUrl()) {
  assertLocalTestDatabase(databaseUrl);

  const client = postgres(databaseUrl, {
    connect_timeout: 30,
    idle_timeout: 0,
    max: 16,
    prepare: false,
    types: {
      json: {
        from: [114],
        parse: (value) => value,
        to: 114,
      },
      jsonb: {
        from: [3802],
        parse: (value) => value,
        to: 3802,
      },
    },
  });

  async function runReserved(run) {
    const reserved = await client.reserve();
    try {
      await reserved.unsafe("reset role; reset all;");
      return await run(reserved);
    } catch (error) {
      const message = formatError(error);
      const wrapped = new Error(message);
      wrapped.stderr = message;
      throw wrapped;
    } finally {
      reserved.release();
    }
  }

  return {
    async asUser(userId, statement) {
      return runReserved(async (reserved) => {
        await reserved.unsafe(`set role authenticated; set request.jwt.claim.sub = '${userId}';`);
        const result = await reserved.unsafe(statement);
        return formatResult(result);
      });
    },
    async close() {
      await client.end({ timeout: 5 });
    },
    async sql(statement) {
      return runReserved(async (reserved) => {
        const result = await reserved.unsafe(statement);
        return formatResult(result);
      });
    },
  };
}

/** Removes marketplace db acceptance fixtures in FK-safe order. */
export function cleanupMarketplaceUsersSql(userIds) {
  const list = userIds.map((id) => `'${id}'`).join(", ");
  return `
delete from auction_private.offer_audit_events where actor_id in (${list});
delete from auction_private.auction_item_hold_events
  where item_id in (select id from public.catalog_items where seller_id in (${list}));
delete from auction_private.auctions
  where seller_id in (${list})
    or catalog_item_id in (select id from public.catalog_items where seller_id in (${list}))
    or id in (select id from auction_private.auction_submissions where seller_id in (${list}));
delete from auction_private.auction_submissions
  where seller_id in (${list})
    or item_id in (select id from public.catalog_items where seller_id in (${list}));
delete from auction_private.item_likes
  where account_id in (${list})
    or item_id in (select id from public.catalog_items where seller_id in (${list}));
delete from auction_private.seller_follows
  where account_id in (${list}) or seller_id in (${list});
delete from auction_private.auction_favorites where account_id in (${list});
delete from public.catalog_items where seller_id in (${list});
delete from public.auction_stores where seller_id in (${list});
delete from auction_private.seller_reputation_decisions where user_id in (${list});
delete from auth.users where id in (${list});`;
}
