// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MenuContent } from "./MenuContent";

describe("MenuContent", () => {
  afterEach(cleanup);

  it("shows cents only when a price has them", () => {
    render(
      <MenuContent
        menu={{
          categories: [
            {
              items: [{ name: "Leek", price: 11 }, { name: "Salad", price: 6.5 }, { name: "Lamb" }],
              name: "Tonight",
            },
          ],
          currency: "EUR",
        }}
      />,
    );
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Leek€11",
      "Salad€6.50",
      "LambAsk for price",
    ]);
  });
});
