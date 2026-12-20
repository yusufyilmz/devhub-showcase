// From the workspace root with Storybook already running. See design-library.md.
import { chromium } from "@playwright/test";

const port = process.argv[2] ?? "6006";
if (!/^\d+$/.test(port)) throw new Error("Expected a local Storybook port.");
const root = new URL(`http://127.0.0.1:${port}/iframe.html`);
const comparisons = [];

function compare(id, field, actual, expected, context) {
  const match = Number.isFinite(actual) && Math.abs(actual - expected) <= 0.5;
  comparisons.push({ actual, expected, field, id, match, ...context });
}

async function story(page, name, width, args) {
  const url = new URL(root);
  url.searchParams.set("id", `ui-${name}`);
  url.searchParams.set("viewMode", "story");
  url.searchParams.set("globals", "mode:light;theme:platform;brand:default;spacing:comfortable");
  if (args) {
    url.searchParams.set(
      "args",
      Object.entries(args)
        .map(([key, value]) => `${key}:${value}`)
        .join(";"),
    );
  }
  await page.setViewportSize({ height: 900, width });
  await page.goto(url.href, { waitUntil: "domcontentloaded" });
  await page.locator("#storybook-root > *").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  return page.locator("#storybook-root");
}

// December 12. Node, story, slot, browser width, reference width, height, radius, fixture.
const frames = [
  [
    "118:371",
    "actions-button--default",
    "button",
    400,
    70,
    32,
    8,
    { args: { size: "default", variant: "default" } },
  ],
  ["117:414", "cards-card--default", "card", 388, 308, 154, 12, { hostWidth: 308 }],
  ["209:2429", "navigation-tabs--default", "tabs", 412, 332, 106, 0],
  ["209:2473", "navigation-tabs--line-variant", "tabs", 412, 332, 106, 0],
  ["209:2451", "navigation-tabs--vertical", "tabs", 412, 332, 108, 0],
  ["2542:1851", "navigation-tabs--content-tabs-narrow", "tabs", 407, 327, 222, 0],
  ["2542:1797", "navigation-tabs--content-tabs-default", "tabs", 1160, 1080, 182, 0],
  ["950:18613", "displays-media--cover", "media", 440, 360, 250.6699981689453, 24],
  ["714:6419", "displays-cover--without-cover", "cover", 1072, 992, 438, 0],
  ["714:6437", "displays-cover--visitor", "cover", 1072, 992, 438, 0],
  ["714:6455", "displays-cover--tablet", "cover", 848, 768, 462, 0],
  [
    "714:6473",
    "displays-cover--visitor",
    "cover",
    848,
    768,
    462,
    0,
    { args: { viewport: "tablet" } },
  ],
  ["714:6491", "displays-cover--mobile", "cover", 455, 375, 374, 0],
  ["714:6509", "displays-cover--mobile-visitor", "cover", 455, 375, 374, 0],
  ["740:8082", "layout-background--float-artwork", "background", 800, 720, 360, 8],
];

async function measureFrame(page, [id, name, slot, viewport, width, height, radius, fixture = {}]) {
  const canvas = await story(page, name, viewport, fixture.args);
  // Isolate Storybook's responsive framing. Keep the component and its own wrapper untouched.
  const surface = canvas.locator("[data-story-canvas] > .story-canvas-surface");
  await surface.evaluate((host, hostWidth) => {
    host.style.setProperty("--section-story-padding", "0px");
    // The Card story fills its parent. Other stories supply their own size constraints.
    if (hostWidth) {
      host.style.boxSizing = "content-box";
      host.style.inlineSize = `${hostWidth}px`;
    }
  }, fixture.hostWidth);
  const box = await surface.locator(`[data-slot="${slot}"]`).evaluate((element, args) => {
    for (const [key, value] of Object.entries(args ?? {})) {
      if (element.dataset[key] !== value) {
        throw new Error(
          `Expected data-${key}="${value}" on ${element.dataset.slot}, got ${element.dataset[key]}`,
        );
      }
    }
    const { width, height } = element.getBoundingClientRect();
    return {
      height,
      parentWidth: element.parentElement.clientWidth,
      radius: Number.parseFloat(getComputedStyle(element).borderTopLeftRadius),
      width,
    };
  }, fixture.args);
  const context = { args: fixture.args, parentWidth: box.parentWidth, story: name, viewport };
  compare(id, "width", box.width, width, context);
  compare(id, "height", box.height, height, context);
  compare(id, "radius", box.radius, radius, context);
}

async function measurePlayback(page, layer, name, selector, durationMs, reduced) {
  await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
  const canvas = await story(page, name, 800);
  // Both float tracks reach -12px at 1.5s. Card plays a shorter loop.
  const result = await canvas.locator(selector).evaluate((element, time) => {
    const [animation] = element.getAnimations();
    if (animation) {
      animation.pause();
      animation.currentTime = time;
    }
    const style = getComputedStyle(element);
    return {
      duration: Number.parseFloat(style.animationDuration) * 1000,
      offset:
        style.translate === "none" ? 0 : Number.parseFloat(style.translate.split(" ")[1] ?? "0"),
    };
  }, 1500);
  compare(
    layer,
    reduced ? "reduced duration" : "duration",
    result.duration,
    reduced ? 0 : durationMs,
  );
  compare(layer, reduced ? "reduced y" : "y", result.offset, reduced ? 0 : -12);
}

// Shadow strength variable 1184:1049 scales only alpha. Style ID, name, Y, blur, alpha.
const shadows = [
  ["S:7ed07a2cfab28a2bd97a5fe6da5c6a33c99970a4,", "shadow/xs", 0.5, 1, 0.06],
  ["S:fdfdd4b71fa1131dd627930c063c8c236b1f3e3f,", "shadow/sm", 1, 3, 0.075],
  ["S:512d9485e84893fca845246c8c0e90ebeb36ce85,", "shadow/md", 2, 4, 0.07999999821186066],
  ["S:ecbed0bc33da9a7ea8aa84760ace06547673075d,", "shadow/lg", 5, 10, 0.11999999731779099],
  ["S:002e48954ad9071be2f1949492a6930bca578a01,", "shadow/2xl", 16, 32, 0.20000000298023224],
  ["S:731379333997993da5ab144d908de56a1a24cea0,", "shadow/xl", 8, 16, 0.1599999964237213],
];
const strengths = [
  ["Soft", 1],
  ["None", 0],
  ["Medium", 2],
  ["Strong", 3],
];

async function measureElevation(page, theme) {
  const checks = await page.evaluate(
    ({ shadows, strengths, theme }) => {
      const root = document.documentElement;
      root.dataset.mode = theme;
      root.classList.toggle("dark", theme === "dark");
      const tint = theme === "dark" ? "color-mix(in srgb, #76e0eb 32%, black)" : "black";
      const contrast = theme === "dark" ? 0.5 / 0.12 : 1;
      const scope = document.createElement("div");
      const probe = document.createElement("div");
      const reference = document.createElement("div");
      document.body.append(scope);
      scope.append(probe, reference);
      const results = [];
      for (const host of [root, scope]) {
        root.dataset.shadow = "soft";
        for (const [name, level] of strengths) {
          host.dataset.shadow = name.toLowerCase();
          for (const [id, style, y, blur, alpha] of shadows) {
            const token = style.replace("/", "-");
            const opacity = Math.min(1, alpha * level * contrast);
            reference.style.boxShadow = `0 ${y}px ${blur}px rgb(from ${tint} r g b / ${opacity})`;
            const expected = getComputedStyle(reference).boxShadow;
            probe.style.boxShadow = "";
            probe.className = token;
            const utility = getComputedStyle(probe).boxShadow;
            probe.className = "";
            probe.style.boxShadow = `var(--${token})`;
            const direct = getComputedStyle(probe).boxShadow;
            // Tailwind prepends transparent ring layers to the utility shadow.
            const match = direct === expected && utility.endsWith(expected);
            const field = `${theme} ${host === root ? "root" : "nested"} ${name} ${style}`;
            results.push({ actual: { direct, utility }, expected, field, id, match });
          }
        }
      }
      scope.remove();
      return results;
    },
    { shadows, strengths, theme },
  );
  comparisons.push(...checks);
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: "no-preference" });
  page.setDefaultTimeout(15000);
  for (const frame of frames) await measureFrame(page, frame);
  for (const reduced of [false, true]) {
    await measurePlayback(
      page,
      "2609:44555",
      "layout-background--float-artwork",
      '[data-layer="animation"]',
      3000,
      reduced,
    );
    await measurePlayback(
      page,
      "2662:3059",
      "cards-card--motion-presets",
      '[data-motion="float"]',
      2000,
      reduced,
    );
  }
  for (const theme of ["light", "dark"]) await measureElevation(page, theme);
  process.stdout.write(`${JSON.stringify(comparisons, null, 2)}\n`);
  if (comparisons.some((check) => !check.match)) process.exitCode = 1;
} finally {
  await browser.close();
}
