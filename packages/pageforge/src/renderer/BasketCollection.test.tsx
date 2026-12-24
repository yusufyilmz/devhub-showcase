import { describe, expect, it } from "vitest";

import { createSectionCatalog } from "../catalog/sections/catalog";
import { serializeSection } from "../document/sections/documents";

describe("Basket and payment", () => {
  it("only stores authored cards", () => {
    const draft = createSectionCatalog([]).find(
      (entry) => entry.kind === "Basket and payment",
    )?.draft;
    if (!draft) throw new Error("Missing basket");
    expect(draft.document.content[0]).toMatchObject({ collection: "basket", kind: "group" });
    expect(serializeSection(draft)).not.toMatch(
      /"(checkout|paymentFields|quantity|token|paymentId|cartId|onRequestPayment|url)":/,
    );
  });
});
