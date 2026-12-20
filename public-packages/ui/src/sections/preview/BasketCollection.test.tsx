// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BasketCollection } from "./BasketCollection";
import { basketLabels } from "./preview.examples";

const entries = [{ content: <p>Sample cup</p>, id: "cup", title: "Cup" }];

describe("Basket and payment", () => {
  afterEach(cleanup);
  it("leaves the public payment action disabled", () => {
    render(<BasketCollection entries={entries} label="Bag" labels={basketLabels} />);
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
    const view = render(
      <BasketCollection checkout={checkout} entries={entries} label="Bag" labels={basketLabels} />,
    );
    expect(screen.queryByText("Sample cup")).toBeNull();
    expect(screen.getByText("Verified item · €14")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(request.mock.calls).toEqual([[]]);
    view.rerender(
      <BasketCollection
        checkout={{ ...checkout, pending: true }}
        entries={entries}
        label="Bag"
        labels={basketLabels}
      />,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(request).toHaveBeenCalledTimes(1);
  });
  it("omits a basket without visible items", () => {
    const view = render(<BasketCollection entries={[]} label="Bag" labels={basketLabels} />);
    expect(view.container.childElementCount).toBe(0);
  });
});
