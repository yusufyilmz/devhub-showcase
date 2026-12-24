import { describe, expect, it } from "vitest";

import { id, services } from "../../__mocks__/fixtures";
import type { SectionCommand } from "./command-schema";
import { applySectionCommands } from "./commands";
import { readSection, serializeSection } from "./documents";
import { createHistory, recordChange, redo, undo } from "./history";
import { sectionReferences } from "./identity";
import {
  acceptSectionProposal,
  reviewSectionProposal,
  type SectionHost,
  type SectionProposal,
} from "./proposals";

const target = {
  ownerId: id(18),
  pageId: id(16),
  placementId: id(17),
  revision: 3,
  sectionId: id(1),
  selection: "header" as const,
  siteId: id(15),
};
const host: SectionHost = {
  assets: [],
  collections: [],
  commands: ["set", "update", "layout", "insert"],
  pages: [],
  target,
};
const request = {
  commands: [{ fields: { header: { title: "Dinner" } }, type: "set" as const }],
  registryVersion: 1,
  requestId: id(19),
  schemaVersion: 2,
  target,
};

function reverseObjectKeys(_key: string, value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  return Object.fromEntries(Object.entries(value).reverse());
}

function mixedSection() {
  return applySectionCommands(services(), [
    {
      index: 1,
      node: {
        children: [
          {
            id: id(6),
            images: [{ alt: "Dining room", assetId: id(50), id: id(7) }],
            kind: "gallery",
            layout: "grid",
          },
          {
            id: id(8),
            items: [
              {
                answer: "Yes, with a reservation.",
                id: id(9),
                links: [
                  { destination: { nodeId: id(6), type: "node" }, id: id(10), label: "Photos" },
                  { destination: { nodeId: id(3), type: "node" }, id: id(11), label: "Dining" },
                  { destination: { pageId: id(51), type: "page" }, id: id(12), label: "Reserve" },
                ],
                media: { alt: "Menu", assetId: id(52) },
                question: "Can we dine here?",
              },
            ],
            kind: "faq",
            layout: "accordion",
          },
        ],
        id: id(5),
        kind: "group",
        layout: "stack",
      },
      parentId: null,
      type: "insert",
    },
  ]);
}

describe("Scoped section proposals", () => {
  it("ignores stored object key order but rejects changes to authored list order", () => {
    const source = services();
    const proposal = reviewSectionProposal(host, source, request);
    const restored: SectionProposal = JSON.parse(JSON.stringify(proposal, reverseObjectKeys));
    expect(acceptSectionProposal(host, source, restored)).toEqual(proposal.after);
    const group = restored.after.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing services");
    group.children.reverse();
    expect(() => acceptSectionProposal(host, source, restored)).toThrow("Review the updated draft");
  });

  it("replays a mixed Gallery and FAQ copy, move and restyle as one reversible intent", () => {
    const source = mixedSection();
    const history = createHistory(source);
    const all: SectionHost = {
      ...host,
      assets: [id(50), id(52)],
      commands: ["duplicate", "layout", "move", "set"],
      pages: [id(51)],
      target: { ...target, selection: "section" },
    };
    const commands: SectionCommand[] = [
      {
        fields: {
          cover: { alt: "Dining room", assetId: id(50), enabled: true },
          theme: { brand: "sand", mode: "dark" },
        },
        type: "set",
      },
      { id: id(5), ids: [20, 21, 22, 23, 24, 25, 26, 27].map(id), type: "duplicate" },
      { id: id(20), settings: { layout: "grid", smallScreens: "stack" }, type: "layout" },
      { id: id(4), index: 1, parentId: id(20), type: "move" },
    ];
    const batch = { ...request, commands, target: all.target };
    const proposal = reviewSectionProposal(all, source, batch);
    expect(history.present).toEqual(mixedSection());
    const accepted = acceptSectionProposal(all, history.present, proposal);
    expect(accepted).toEqual(applySectionCommands(source, commands));
    expect(accepted.document).toMatchObject({
      cover: { assetId: id(50), enabled: true },
      theme: { brand: "sand", mode: "dark" },
    });
    expect(accepted.document.content[1]).toEqual(source.document.content[1]);
    const copy = accepted.document.content[2];
    if (copy?.kind !== "group") throw new Error("Missing copied group");
    expect(copy).toMatchObject({
      children: [{ id: id(21), kind: "gallery" }, { id: id(4) }, { id: id(23), kind: "faq" }],
      layout: "grid",
    });
    expect(sectionReferences(copy)).toMatchObject({
      assetId: [id(50), id(52)],
      id: [20, 21, 22, 4, 23, 24, 25, 26, 27].map(id),
      nodeId: [id(21), id(3)],
      pageId: [id(51)],
    });
    const changed = recordChange(history, accepted);
    const previous = undo(changed);
    expect(previous.present).toEqual(mixedSection());
    expect(redo(previous).present).toEqual(readSection(serializeSection(accepted)));
    expect(() => acceptSectionProposal(all, accepted, proposal)).toThrow();
    expect(() => acceptSectionProposal({ ...all, assets: [id(50)] }, source, proposal)).toThrow();
    expect(() => reviewSectionProposal(all, source, { ...batch, schemaVersion: 3 })).toThrow();
    expect(() =>
      reviewSectionProposal(all, source, {
        ...batch,
        commands: [...commands, { id: id(21), index: 0, parentId: id(23), type: "move" }],
      }),
    ).toThrow();
    expect(previous.present).toEqual(mixedSection());
    expect(redo(previous).present).toEqual(accepted);
  });

  it("restricts a selected heading title to copy edits", () => {
    const selected = { ...target, selection: "header.title" as const };
    const review = (fields: unknown) =>
      reviewSectionProposal({ ...host, target: selected }, services(), {
        ...request,
        commands: [{ fields, type: "set" }],
        target: selected,
      });
    expect(review({ header: { title: "Dinner" } }).after.document.header?.title).toBe("Dinner");
    expect(() => review({ header: { actions: [], title: "Dinner" } })).toThrow();
    expect(() => review({ footer: { enabled: false }, header: { title: "Dinner" } })).toThrow();
  });
  it("restricts a selected intro to copy edits", () => {
    const selected = { ...target, selection: "header.description" as const };
    const review = (fields: unknown) =>
      reviewSectionProposal({ ...host, target: selected }, services(), {
        ...request,
        commands: [{ fields, type: "set" }],
        target: selected,
      });
    expect(
      review({ header: { description: "Open late" } }).after.document.header?.description,
    ).toBe("Open late");
    expect(() => review({ header: { title: "Dinner" } })).toThrow();
    expect(() => review({ header: { actions: [], description: "Open late" } })).toThrow();
  });
  it("restricts a selected block text to that one text", () => {
    const source = applySectionCommands(services(), [
      {
        index: 0,
        node: { body: "Old", heading: "News", id: id(40), kind: "text" },
        parentId: null,
        type: "insert",
      },
    ]);
    const selected = { ...target, selection: `${id(40)}.body` };
    const review = (blockId: string, changes: unknown) =>
      reviewSectionProposal({ ...host, target: selected }, source, {
        ...request,
        commands: [{ changes, id: blockId, type: "update" }],
        target: selected,
      });
    const { after } = review(id(40), { body: "New", kind: "text" });
    expect(after.document.content[0]).toMatchObject({ body: "New", heading: "News" });
    expect(() => review(id(40), { heading: "Other", kind: "text" })).toThrow();
    expect(() => review(id(40), { body: "New", heading: "Other", kind: "text" })).toThrow();
    expect(() => review(id(41), { body: "New", kind: "text" })).toThrow();
  });
  it("previews a header-only change and applies the same edit as one manual intent", () => {
    const source = services();
    const proposal = reviewSectionProposal(host, source, request);
    expect(source.document.header?.title).toBe("Services");
    const result = acceptSectionProposal(host, source, proposal);
    expect(result).toEqual(applySectionCommands(source, request.commands));
    expect(result.document.content).toEqual(source.document.content);
    expect(undo(recordChange(createHistory(source), result)).present).toEqual(source);
    expect(() => acceptSectionProposal(host, result, proposal)).toThrow();
    expect(() => acceptSectionProposal({ ...host, commands: [] }, source, proposal)).toThrow();
    expect(() =>
      acceptSectionProposal(host, source, {
        ...proposal,
        request: {
          ...proposal.request,
          commands: [{ fields: { header: { title: "Changed" } }, type: "set" }],
        },
      }),
    ).toThrow();
  });
  it("checks the request against host identity, selection, versions and revision", () => {
    const review = (body: unknown) => reviewSectionProposal(host, services(), body);
    for (const changed of [
      { siteId: id(40) },
      { ownerId: id(40) },
      { pageId: id(40) },
      { placementId: id(40) },
      { sectionId: id(40) },
      { revision: 4 },
      { selection: "footer" },
    ])
      expect(() => review({ ...request, target: { ...target, ...changed } })).toThrow();
    for (const changed of [
      { registryVersion: 2 },
      { schemaVersion: 1 },
      {
        commands: [
          { fields: { footer: { enabled: false }, header: { title: "OK" } }, type: "set" },
        ],
      },
      { commands: [{ id: id(2), type: "remove" }] },
    ])
      expect(() => review({ ...request, ...changed })).toThrow();
  });
  it("allows only selected node edits and rechecks hidden references on acceptance", () => {
    const scoped = { ...host, target: { ...target, selection: id(3) } };
    const change = {
      ...request,
      commands: [
        { changes: { item: { title: "Tables" }, kind: "service" }, id: id(3), type: "update" },
      ],
      target: scoped.target,
    };
    expect(reviewSectionProposal(scoped, services(), change).after).toEqual(
      applySectionCommands(services(), [
        { changes: { item: { title: "Tables" }, kind: "service" }, id: id(3), type: "update" },
      ]),
    );
    expect(() =>
      reviewSectionProposal(scoped, services(), {
        ...change,
        commands: [{ ...change.commands[0], id: id(4) }],
      }),
    ).toThrow();
    const all = { ...host, assets: [id(50)], target: { ...target, selection: "section" as const } };
    const proposal = reviewSectionProposal(all, services(), {
      ...request,
      commands: [
        { fields: { cover: { alt: "Table", assetId: id(50), enabled: false } }, type: "set" },
      ],
      target: all.target,
    });
    expect(() => acceptSectionProposal({ ...all, assets: [] }, services(), proposal)).toThrow();
  });
});
