// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./index";

describe("Breadcrumb", () => {
  afterEach(cleanup);

  it("labels the current page and hides the separator from assistive technology", () => {
    render(
      <Breadcrumb aria-label="Location">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/work">Work</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Projects</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    const nav = screen.getByRole("navigation", { name: "Location" });
    expect(nav.querySelector('[aria-current="page"]')?.textContent).toBe("Projects");
    expect(screen.getByRole("link").getAttribute("href")).toBe("/work");
    expect(nav.querySelector('li[aria-hidden="true"] svg')).toBeTruthy();
  });

  it("accepts a host link and custom separator", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <a href="/studio">Studio</a>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByText("/").getAttribute("aria-hidden")).toBe("true");
  });
});
