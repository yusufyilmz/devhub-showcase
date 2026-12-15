import { describe, expect, it } from "vitest";

import { id, services } from "../__mocks__/fixtures";
import { applySectionCommands } from "./commands";
import { createHistory, recordChange, undo } from "./history";
import { acceptSectionProposal, reviewSectionProposal, type SectionHost } from "./proposals";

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
describe("Scoped section proposals", () => {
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
