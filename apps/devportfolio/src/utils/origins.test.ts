import { describe, expect, it } from "vitest";

import { applicationOrigins } from "@/env";

import { ownerPath, publicLinks, sameOrigin, withLayout } from "./origins";

const author = "https://author.example.test";
const studio = "https://studio.example.test";

describe("portfolio origins", () => {
  it("accepts independent HTTPS previews and local ports", () => {
    expect(applicationOrigins(author, studio)).toMatchObject({
      MYDEVPORTFOLIO_ORIGIN: author,
      MYDEVSTUDIO_ORIGIN: studio,
    });
    expect(applicationOrigins(undefined, undefined).MYDEVPORTFOLIO_ORIGIN).toBe(
      "http://127.0.0.1:3002",
    );
  });

  it("does not silently use local links on a hosted preview", () => {
    expect(() => applicationOrigins(author, undefined, true)).toThrow();
    expect(() => applicationOrigins(undefined, studio, true)).toThrow();
    expect(applicationOrigins(author, studio, true).MYDEVSTUDIO_ORIGIN).toBe(studio);
  });

  it.each([
    "https://a@b.test",
    "https://site.test/path",
    "http://example.test",
    "javascript:alert(1)",
    "//other.test",
    "https://site.test?q",
    studio,
  ])("rejects unsafe or ambiguous origin %s", (value) => {
    expect(() => applicationOrigins(value, studio)).toThrow();
  });

  it("keeps visitor outputs and the fallback editor on the configured Studio host", () => {
    expect(publicLinks("alex-demo", studio)).toEqual({
      chat: `${studio}/alex-demo/chat`,
      cv: `${studio}/alex-demo/cv.pdf`,
      edit: `${studio}/alex-demo/edit`,
      icon: `${studio}/alex-demo/icon.svg`,
      profile: `${studio}/alex-demo`,
      share: `${studio}/alex-demo/share.png`,
    });
    expect(() => publicLinks("//other.example", studio)).toThrow();
    expect(() => publicLinks("cv-285d616c-c2cf-454d-a73c-568b313b60ed", studio)).toThrow();
  });

  it("requires the authoring origin on mutations, even for an internally consistent hostile request", () => {
    const post = (url: string, headers: Record<string, string>) =>
      sameOrigin(new Request(url, { headers, method: "POST" }), author);
    expect(post(author, { origin: author })).toBe(true);
    expect(post(author, {})).toBe(false);
    expect(post(author, { origin: studio })).toBe(false);
    expect(post(studio, { origin: studio })).toBe(false);
    expect(post(author, { host: "evil.example", origin: author })).toBe(false);
    expect(post(author, { origin: author, "x-forwarded-host": "evil.example" })).toBe(false);
  });

  it("only carries known layouts through sign-in and routes from the verified profile", () => {
    expect(withLayout("/start", "designer")).toBe("/start?layout=designer");
    expect(withLayout("/start", "//evil.example")).toBe("/start");
    expect(withLayout("/start", ["designer", "creator"])).toBe("/start");
    expect(ownerPath({ profile: {}, username: "alex-demo" }, "designer")).toBe("/alex-demo/edit");
    expect(
      ownerPath({ profile: { templateChosen: false }, username: "alex-demo" }, "designer"),
    ).toBe("/setup?layout=designer");
    expect(ownerPath({ profile: {}, username: "cv-285d616c-c2cf-454d-a73c-568b313b60ed" })).toBe(
      "/setup",
    );
    expect(ownerPath({ profile: {}, username: "//evil.example" })).toBe("/setup");
  });
});
