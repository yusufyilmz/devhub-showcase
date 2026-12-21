import { performance } from "node:perf_hooks";

import { PGlite } from "@electric-sql/pglite";

const schema = `
  create table sites (
    id text primary key, handle text unique not null, active_release text,
    settings jsonb not null
  );
  create table draft_pages (
    site_id text references sites(id), id text, document jsonb not null,
    primary key (site_id, id)
  );
  create table draft_sections (
    site_id text, page_id text, id text, document jsonb not null,
    primary key (site_id, page_id, id),
    foreign key (site_id, page_id) references draft_pages(site_id, id)
  );
  create table releases (
    site_id text references sites(id), id text, manifest jsonb not null,
    primary key (site_id, id)
  );
  create table release_pages (
    site_id text, release_id text, slug text, document jsonb not null,
    primary key (site_id, release_id, slug),
    foreign key (site_id, release_id) references releases(site_id, id)
  );
  alter table sites add foreign key (id, active_release) references releases(site_id, id);
`;

const routeQuery = `
  select page.document from sites
  join release_pages page on page.site_id = sites.id and page.release_id = sites.active_release
  where sites.handle = $1 and page.slug = $2
`;

const detail = [
  "See current availability and ask which options fit your project.",
  "Arrange a visit to see the space and discuss what happens next.",
  "Browse recent examples, learn how we work and send us a question.",
  "Review the collection notes, credits and details before booking a visit.",
  "Read about visits, access, contact options and the studio schedule.",
  "Compare available services and learn more about the people behind each one.",
];

function seedPage(index) {
  const title = ["Home", "About"][index] ?? `Gallery or services page ${index + 1}`;
  const slug = ["", "about"][index] ?? `page-${index + 1}`;
  const id = `page-${index + 1}`;
  const sections = Array.from({ length: 8 }, (_, sectionIndex) => {
    const type = ["hero", "text", "text", "gallery", "features", "faq", "text", "cta"][
      sectionIndex
    ];
    return {
      assets: type === "gallery" ? [1, 2, 3, 4].map((asset) => `${id}-image-${asset}`) : [],
      body: detail.map(
        (_, textIndex) => detail[(textIndex + index + sectionIndex) % detail.length],
      ),
      draftNote: "Internal review note",
      heading: `${title} section ${sectionIndex + 1}`,
      id: `${id}-section-${sectionIndex + 1}`,
      schemaVersion: 1,
      type,
    };
  });
  return {
    id,
    layout: index % 2 ? "split-scroll" : "flow",
    schemaVersion: 1,
    sections,
    slug,
    title,
  };
}

function publicPage(page) {
  return {
    layout: page.layout,
    schemaVersion: page.schemaVersion,
    sections: page.sections.map(({ schemaVersion, type, heading, body, assets }) => ({
      assets,
      body,
      heading,
      schemaVersion,
      type,
    })),
    title: page.title,
  };
}

async function seed(db, count) {
  const pages = Array.from({ length: count }, (_, index) => seedPage(index));
  const manifest = {
    homePageId: pages[0].id,
    routes: pages.map(({ id, slug }) => ({ id, slug })),
    schemaVersion: 1,
  };
  const settings = {
    homePageId: pages[0].id,
    locale: "en",
    name: "Fixture studio",
    schemaVersion: 1,
  };
  const projectionBytes = [];
  await db.transaction(async (tx) => {
    await tx.query("insert into sites values ('site-a', 'fixture-studio', null, $1)", [settings]);
    await tx.query("insert into releases values ('site-a', 'release-a', $1)", [manifest]);
    for (const { sections, ...page } of pages) {
      const document = { ...page, sectionIds: sections.map(({ id }) => id) };
      await tx.query("insert into draft_pages values ('site-a', $1, $2)", [page.id, document]);
      for (const section of sections) {
        await tx.query("insert into draft_sections values ('site-a', $1, $2, $3)", [
          page.id,
          section.id,
          section,
        ]);
      }
      const projection = publicPage({ ...page, sections });
      projectionBytes.push(Buffer.byteLength(JSON.stringify(projection)));
      await tx.query("insert into release_pages values ('site-a', 'release-a', $1, $2)", [
        page.slug,
        projection,
      ]);
    }
    await tx.exec("update sites set active_release = 'release-a' where id = 'site-a'");
  });
  return { manifest, pages, projectionBytes };
}

function requireCondition(condition, message) {
  if (!condition) throw new Error(message);
}

async function requireRejection(operation, matches) {
  try {
    await operation;
  } catch (error) {
    if (matches(error)) return;
    throw error;
  }
  throw new Error("Expected the operation to be rejected");
}

async function verifyLifecycle(db, page) {
  const lookup = async (slug) =>
    (await db.query(routeQuery, ["fixture-studio", slug])).rows[0]?.document;
  await db.query("update draft_pages set document = document || $1::jsonb where id = $2", [
    { title: "Unpublished change" },
    page.id,
  ]);
  const activePage = await lookup(page.slug);
  requireCondition(activePage?.title === page.title, "A draft edit reached the public page");
  requireCondition((await lookup("absent")) === undefined, "An unknown route resolved");
  requireCondition(
    !JSON.stringify(activePage).includes("Internal review note"),
    "Draft metadata leaked",
  );
  await requireRejection(
    db.exec("insert into release_pages values ('wrong-site', 'release-a', '', '{}')"),
    (error) => error.code === "23503",
  );
  await requireRejection(
    db.transaction(async (tx) => {
      await tx.exec("insert into releases values ('site-a', 'incomplete', '{}')");
      await tx.exec("update sites set active_release = 'incomplete' where id = 'site-a'");
      throw new Error("Simulated publication failure");
    }),
    (error) => error.message === "Simulated publication failure",
  );
  requireCondition(
    (await lookup(page.slug))?.title === page.title,
    "Rollback lost the live release",
  );
  await db.exec("update sites set active_release = null where id = 'site-a'");
  requireCondition((await lookup(page.slug)) === undefined, "A withdrawn page still resolved");
  await db.exec("update sites set active_release = 'release-a' where id = 'site-a'");
  requireCondition(
    (await lookup(page.slug))?.title === page.title,
    "Restore lost the original page",
  );
}

async function measure(count) {
  const db = new PGlite();
  try {
    await db.exec(schema);
    const { pages, manifest, projectionBytes } = await seed(db, count);
    await db.exec("analyze");
    for (let index = 0; index < 25; index += 1) {
      await db.query(routeQuery, ["fixture-studio", pages[index % count].slug]);
    }
    const samples = [];
    for (let index = 0; index < 200; index += 1) {
      const page = pages[index % count];
      const start = performance.now();
      const result = await db.query(routeQuery, ["fixture-studio", page.slug]);
      samples.push(performance.now() - start);
      requireCondition(
        result.rows[0]?.document.title === page.title,
        "Route resolved the wrong page",
      );
    }
    samples.sort((left, right) => left - right);
    const {
      rows: [storage],
    } = await db.query(`
      select sum(pg_total_relation_size(oid))::integer as total
      from pg_class
      where oid in ('sites'::regclass, 'draft_pages'::regclass, 'draft_sections'::regclass,
        'releases'::regclass, 'release_pages'::regclass)
    `);
    await verifyLifecycle(db, pages[1]);
    return {
      largestPageBytes: Math.max(...projectionBytes),
      lookupMedianMs: Number(samples[100].toFixed(3)),
      lookupP95Ms: Number(samples[189].toFixed(3)),
      manifestBytes: Buffer.byteLength(JSON.stringify(manifest)),
      pages: count,
      postgresRelationBytes: storage.total,
      projectionBytes: projectionBytes.reduce((total, size) => total + size, 0),
      sections: count * 8,
    };
  } finally {
    await db.close();
  }
}

console.table([await measure(2), await measure(50)]);
console.log(
  "Draft isolation, scoped release references, rollback, withdrawal and restoration passed.",
);
