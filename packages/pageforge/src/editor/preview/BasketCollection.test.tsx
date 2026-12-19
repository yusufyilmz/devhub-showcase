// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createSectionCatalog } from "../../sections/catalog";
import { serializeSection } from "../../sections/documents";
import { BasketCollection } from "./BasketCollection";

const entries = [{ content: <p>Sample cup</p>, id: "cup", title: "Cup" }];

describe("Basket and payment", () => {
  afterEach(cleanup);
  it("only stores authored cards and leaves the public payment action disabled", () => {
    const draft = createSectionCatalog([]).find(
      (entry) => entry.kind === "Basket and payment",
    )?.draft;
    if (!draft) throw new Error("Missing basket");
    expect(draft.document.content[0]).toMatchObject({ collection: "basket", kind: "group" });
    expect(serializeSection(draft)).not.toMatch(
      /"(checkout|paymentFields|quantity|token|paymentId|cartId|onRequestPayment|url)":/,
    );
    render(<BasketCollection entries={entries} label="Bag" />);
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
    expect(screen.getByText("Sample cup")).toBeTruthy();
    expect(document.querySelector("form,input,a")).toBeNull();
  });
  it("uses only the host's confirmed summary, disables repeat requests while pending and never passes page data", () => {
    const request = vi.fn();
    const checkout = {
      fields: <p>Payment method</p>,
      onRequestPayment: request,
      pending: false,
      summary: <p>Verified item · €14</p>,
    };
    const view = render(<BasketCollection checkout={checkout} entries={entries} label="Bag" />);
    expect(screen.queryByText("Sample cup")).toBeNull();
    expect(screen.getByText("Verified item · €14")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(request.mock.calls).toEqual([[]]);
    view.rerender(
      <BasketCollection checkout={{ ...checkout, pending: true }} entries={entries} label="Bag" />,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(request).toHaveBeenCalledTimes(1);
  });
  it("omits a basket without visible items", () => {
    const view = render(<BasketCollection entries={[]} label="Bag" />);
    expect(view.container.childElementCount).toBe(0);
  });
});
