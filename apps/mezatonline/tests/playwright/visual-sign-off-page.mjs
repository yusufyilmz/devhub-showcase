import { expect } from "@playwright/test";

import { getMessages } from "@mezatonline/i18n";

import {
  boxesOverlap,
  comparePerformance,
  compositeOver,
  consoleProblems,
  contentFitsFrame,
  contrastRatio,
  coversFrame,
  longHeroCopy,
  messageAt,
  patchIsBusy,
  requiredContrast,
  screenshotName,
  transitionsAreInstant,
} from "./visual-sign-off.mjs";

export async function installLayoutShiftProbe(page) {
  await page.addInitScript(() => {
    const state = { cls: 0 };
    window.__mezatonlineCls = state;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) state.cls += entry.value;
      }
    }).observe({ buffered: true, type: "layout-shift" });
  });
}

export async function checkVisit(page, visit, locale, testInfo) {
  const messages = getMessages(locale);
  const issues = [];
  const onConsole = (message) => {
    if (message.type() === "error") issues.push(message.text());
  };
  const onPageError = (error) => issues.push(String(error));
  page.on("console", onConsole);
  page.on("pageerror", onPageError);
  const started = issues.length;
  try {
    const response = await page.goto(`/${locale}${visit.path}`, { waitUntil: "load" });
    await settle(page);
    const problems = consoleProblems(issues.slice(started));
    expect(problems.hydration, `${visit.id} hydration`).toEqual([]);
    if (visit.outcome === "status") {
      expect(response?.status(), visit.id).toBe(visit.status);
      return;
    }
    if (visit.outcome === "redirect") {
      expect(page.url(), visit.id).toContain(`/${locale}${visit.location}`);
      return;
    }
    expect(response?.ok(), visit.id).toBe(true);
    expect(problems.errors, `${visit.id} console`).toEqual([]);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
    if (visit.message) {
      await expect(
        page.getByText(messageAt(messages, visit.message), { exact: true }).first(),
      ).toBeVisible();
    }
    await expectNoHorizontalOverflow(page);
    await expect(page.locator("[aria-busy='true']")).toHaveCount(0);
    await expectReducedMotion(page, messages);
    const performance = await readPerformance(page);
    const cls = comparePerformance(performance);
    expect(cls.withinFailBudget, `${visit.id} CLS ${performance.cls}`).toBe(true);
    const heading = page.getByRole("main").getByRole("heading", { level: 1 });
    const ratio = await expectReadable(page, heading, visit.id);
    await captureSurface(page, testInfo, screenshotName(visit, locale), {
      cls,
      contrast: ratio,
      performance,
    });
    await expectSkipLink(page, messages.common.skipToContent);
    await expectMobileNavigation(page, messages);
  } finally {
    page.off("console", onConsole);
    page.off("pageerror", onPageError);
  }
}

export async function checkHomepageHero(page, { locale, palette, testInfo, viewport }) {
  const language = locale === "long" ? "en" : locale;
  const messages = getMessages(language);
  const issues = [];
  const onConsole = (message) => {
    if (message.type() === "error") issues.push(message.text());
  };
  const onPageError = (error) => issues.push(String(error));
  page.on("console", onConsole);
  page.on("pageerror", onPageError);
  await page.setViewportSize({ height: viewport.height, width: viewport.width });
  try {
    await page.goto(`/${language}`, { waitUntil: "load" });
    await settle(page);
    const problems = consoleProblems(issues);
    expect(problems.hydration, "hero hydration").toEqual([]);
    expect(problems.errors, "hero console").toEqual([]);
  } finally {
    page.off("console", onConsole);
    page.off("pageerror", onPageError);
  }
  if (locale === "long") await applyLongHeroCopy(page);
  if (palette) await applyPalette(page, messages, palette);

  const hero = page.locator("#home");
  const title = hero.locator("#home-title");
  const description = hero.locator("p").first();
  const primary = hero.getByRole("link", { name: messages.catalog.title });
  const secondary = hero.getByRole("link", { name: messages.listingPolicy.title });
  const notes = [
    hero.locator("span").filter({ hasText: messages.marketplaceHome.features.items.invites.title }),
    hero
      .locator("span")
      .filter({ hasText: messages.marketplaceHome.features.items.serverBids.title }),
  ];
  const categories = page.getByRole("navigation", { name: messages.marketplaceHome.categories });
  await expect(title).toBeVisible();
  await expect(description).toBeVisible();
  await expect(primary).toBeVisible();
  await expect(secondary).toBeVisible();
  await expect(categories.getByRole("link")).toHaveCount(5);
  await expectNoHorizontalOverflow(page);

  const frame = hero.locator("xpath=ancestor::div[contains(@class,'overflow-hidden')][1]");
  const frameBox = await boxOf(frame);
  const imageBox = await boxOf(frame.locator("img").first());
  expect(coversFrame(imageBox, frameBox), "hero image covers the frame").toBe(true);

  const copy = [title, description, ...notes, primary, secondary];
  const copyBoxes = [];
  for (const locator of copy) copyBoxes.push(await inkBox(locator));
  for (const copyBox of copyBoxes) {
    expect(contentFitsFrame(copyBox, frameBox), "hero copy stays inside the photo frame").toBe(
      true,
    );
  }
  expect(overlappingPairs(copyBoxes), "hero copy overlaps").toEqual([]);

  const cards = categories.getByRole("link");
  const cardCount = await cards.count();
  for (let index = 0; index < cardCount; index += 1) {
    const card = cards.nth(index);
    const cardBox = await boxOf(card);
    for (const [copyIndex, copyBox] of copyBoxes.entries()) {
      expect(boxesOverlap(copyBox, cardBox), `copy ${copyIndex} overlaps card ${index}`).toBe(
        false,
      );
    }
    const caption = card.locator(".font-display");
    expect(
      contentFitsFrame(await boxOf(caption), cardBox),
      "category caption stays in its card",
    ).toBe(true);
  }
  await expectReadable(page, cards.first().locator(".font-display"), "category caption", true);

  const mint = title.locator("span");
  for (const sample of [title, mint, description, secondary]) {
    await expectReadable(page, sample, "hero text", true);
  }

  const duration = await categories
    .getByRole("link")
    .first()
    .evaluate((element) => {
      return getComputedStyle(element).transitionDuration;
    });
  expect(transitionsAreInstant(duration), duration).toBe(true);
  const running = await hero.evaluate((element) => {
    return element
      .getAnimations({ subtree: true })
      .filter((animation) => animation.playState === "running").length;
  });
  expect(running, "reduced-motion hero animations").toBe(0);
  await expectReducedMotion(page, messages);

  const shot = page.locator("[data-slot='background']").first();
  const name = `hero-${palette?.id ?? locale}-${viewport.width}.png`;
  await shot.screenshot({ animations: "disabled", path: testInfo.outputPath(name) });
}

async function applyLongHeroCopy(page) {
  await page.locator("#home-title").evaluate((heading, copy) => {
    const text = [...heading.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (text) text.textContent = copy.lead;
    const span = heading.querySelector("span");
    if (span) span.textContent = copy.punchline;
  }, longHeroCopy);
  await page
    .locator("#home p")
    .first()
    .evaluate((element, description) => {
      element.textContent = description;
    }, longHeroCopy.description);
}

async function applyPalette(page, messages, palette) {
  await page.getByRole("button", { exact: true, name: messages.theme.trigger }).click();
  const chooser = page.getByRole("dialog", { name: messages.theme.customizerTitle });
  await chooser.getByRole("button", { exact: true, name: palette.label }).click();
  await expect(page.locator("html")).toHaveAttribute("data-brand", palette.id);
  await page.keyboard.press("Escape");
}

async function expectNoHorizontalOverflow(page) {
  await expect
    .poll(() => page.locator("html").evaluate((html) => html.scrollWidth <= html.clientWidth))
    .toBe(true);
}

async function expectSkipLink(page, name) {
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
}

async function expectMobileNavigation(page, messages) {
  const menu = page.getByRole("button", { name: messages.pageLayout.openNavigation });
  if (await menu.isVisible()) {
    await menu.click();
    await expect(page.getByRole("menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toBeHidden();
    return;
  }
  const navigation = page.getByRole("navigation", { name: messages.pageLayout.navigation });
  if (await navigation.count()) await expect(navigation).toBeVisible();
}

async function expectReducedMotion(page, messages) {
  const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  expect(reduced).toBe(true);
  const next = page.getByRole("button", { name: messages.marketplaceHome.nextSlide });
  if ((await next.count()) === 0 || !(await next.first().isVisible())) return;
  const before = await carouselOffset(page);
  await next.first().click();
  await expect.poll(() => carouselOffset(page)).not.toBe(before);
}

async function carouselOffset(page) {
  return page.locator("[data-slot='carousel-content']").evaluate((element) => element.scrollLeft);
}

async function expectReadable(page, locator, label, busy = false) {
  const color = await usedColor(locator);
  const pixels = await samplePixels(page, locator);
  const background = pixels[Math.floor(pixels.length / 2)];
  const ratio = contrastRatio(compositeOver(color, background, color.alpha), background);
  const font = await fontMetrics(locator);
  expect(ratio, `${label} contrast`).toBeGreaterThanOrEqual(requiredContrast(font));
  if (busy) expect(patchIsBusy(pixels), `${label} sits on a visually busy photo patch`).toBe(false);
  return ratio;
}

async function usedColor(locator) {
  return locator.evaluate((element) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.fillStyle = getComputedStyle(element).color;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return { alpha: a / 255, b, g, r };
  });
}

async function samplePixels(page, locator) {
  await locator.scrollIntoViewIfNeeded();
  const region = await boxOf(locator);
  const clip = {
    height: 8,
    width: 8,
    x: Math.max(0, region.x + region.width / 2 - 4),
    y: Math.max(0, region.y + region.height / 2 - 4),
  };
  await hideText(locator);
  try {
    const buffer = await page.screenshot({ animations: "disabled", clip: roundClip(clip) });
    return decodePixels(page, buffer);
  } finally {
    await restoreText(locator);
  }
}

async function hideText(locator) {
  await locator.evaluate((element) => {
    const paint = (node) => node.style.setProperty("color", "transparent", "important");
    paint(element);
    for (const child of element.querySelectorAll("*")) paint(child);
  });
}

async function restoreText(locator) {
  await locator.evaluate((element) => {
    const clear = (node) => node.style.removeProperty("color");
    clear(element);
    for (const child of element.querySelectorAll("*")) clear(child);
  });
}

async function decodePixels(page, buffer) {
  const encoded = buffer.toString("base64");
  return page.evaluate(async (payload) => {
    const image = new Image();
    image.src = `data:image/png;base64,${payload}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0);
    const data = context.getImageData(0, 0, image.width, image.height).data;
    const pixels = [];
    const step = Math.max(4, Math.floor(data.length / 64 / 4) * 4);
    for (let index = 0; index < data.length; index += step) {
      pixels.push({ b: data[index + 2], g: data[index + 1], r: data[index] });
    }
    return pixels.length ? pixels : [{ b: data[2], g: data[1], r: data[0] }];
  }, encoded);
}

async function fontMetrics(locator) {
  return locator.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      fontSizePx: Number.parseFloat(style.fontSize),
      fontWeight: Number.parseInt(style.fontWeight, 10),
    };
  });
}

async function readPerformance(page) {
  return page.evaluate(() => {
    const navigation = performance.getEntriesByType("navigation")[0];
    return {
      cls: window.__mezatonlineCls?.cls ?? Number.NaN,
      loadMs: navigation ? navigation.loadEventEnd : null,
      ttfbMs: navigation ? navigation.responseStart : null,
    };
  });
}

async function captureSurface(page, testInfo, name, report) {
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    mask: [page.locator('time, [data-slot="auction-countdown"]')],
    maskColor: "#8b8793",
    path: testInfo.outputPath(name),
  });
  await testInfo.attach(name.replace(/\.png$/, ".json"), {
    body: JSON.stringify(report),
    contentType: "application/json",
  });
}

async function inkBox(locator) {
  const box = await locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const rect = range.getBoundingClientRect();
    return { height: rect.height, width: rect.width, x: rect.x, y: rect.y };
  });
  expect(box.height, "ink box").toBeGreaterThan(0);
  return box;
}

async function boxOf(locator) {
  const box = await locator.boundingBox();
  expect(box, "visible box").toBeTruthy();
  return box;
}

function overlappingPairs(boxes) {
  const pairs = [];
  for (let left = 0; left < boxes.length; left += 1) {
    for (let right = left + 1; right < boxes.length; right += 1) {
      if (boxesOverlap(boxes[left], boxes[right])) pairs.push([left, right]);
    }
  }
  return pairs;
}

function roundClip(clip) {
  return {
    height: Math.max(1, Math.round(clip.height)),
    width: Math.max(1, Math.round(clip.width)),
    x: Math.max(0, Math.round(clip.x)),
    y: Math.max(0, Math.round(clip.y)),
  };
}

function settle(page) {
  return page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  );
}
