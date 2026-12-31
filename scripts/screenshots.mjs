// Generates light + dark screenshots for ha-digital-twin-card (run in CI by the Screenshots workflow).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const MOCK_CFG = {
  nodes: [
    { id: "pir", name: "Porch PIR", kind: "sensor", state: "on", x: 52, y: 28 },
    { id: "scene", name: "Welcome Rule", kind: "automation", state: "triggered", x: 162, y: 60 },
    { id: "lamp", name: "Entry Lamp", kind: "device", state: "on", x: 268, y: 28 },
  ],
  flows: [
    { from: "pir", to: "scene", kind: "trigger", active: true },
    { from: "scene", to: "lamp", kind: "turn_on", active: true },
  ],
};

mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--disable-partial-raster"],
});

try {
  const page = await browser.newPage({ viewport: { width: 460, height: 800 } });
  await page.route("https://twin.test/**", (route) => {
    const file = new URL(route.request().url()).pathname.slice(1);
    if (file.startsWith("digital-twin-card")) {
      return route.fulfill({ path: `dist/${file}`, contentType: "text/javascript; charset=utf-8" });
    }
    return route.fulfill({
      contentType: "text/html",
      body: `<meta charset="utf-8"><style>
        body { margin: 0; padding: 16px; background: var(--bg, #eef1f5); }
        ha-card { border-radius: 14px; background: var(--card-background-color, #fff); box-shadow: 0 2px 10px rgba(0,0,0,.12); }
      </style><div id="root"></div><script src="/digital-twin-card.js"></script>`,
    });
  });

  await page.goto("https://twin.test/");
  await page.evaluate(() => {
    customElements.define(
      "ha-card",
      class extends HTMLElement {
        connectedCallback() {
          if (this.shadowRoot) return;
          const root = this.attachShadow({ mode: "open" });
          queueMicrotask(() => root.append(document.createElement("slot")));
        }
      },
    );
  });

  const shots = [
    ["diagram", "digital-twin-card", { ...MOCK_CFG, layout: "diagram" }],
    ["flows", "digital-twin-card", { ...MOCK_CFG, layout: "flows" }],
    ["nodes", "digital-twin-card", { ...MOCK_CFG, layout: "nodes" }],
    ["mini", "digital-twin-mini-card", { ...MOCK_CFG, layout: "diagram" }],
  ];

  for (const [name, tag, config] of shots) {
    for (const dark of [false, true]) {
      await page.evaluate(
        async ({ tag, config, dark }) => {
          document.body.style.setProperty("--bg", dark ? "#11151b" : "#eef1f5");
          document.body.style.setProperty("--card-background-color", dark ? "#1c2128" : "#ffffff");
          document.body.style.setProperty("--primary-text-color", dark ? "#e6ebf2" : "#1c222b");
          document.body.style.setProperty("--secondary-text-color", dark ? "#9aa6b5" : "#5a6577");
          const el = document.createElement(tag);
          el.setConfig(config);
          el.hass = { language: "en", states: {}, themes: { darkMode: dark } };
          document.getElementById("root").replaceChildren(el);
          await new Promise((r) => setTimeout(r, 80));
          const freeze = (root) => {
            for (const anim of root.getAnimations()) {
              anim.pause();
              anim.currentTime = 0;
            }
            for (const node of root.querySelectorAll("*")) if (node.shadowRoot) freeze(node.shadowRoot);
          };
          freeze(document);
        },
        { tag, config, dark },
      );

      const out = `screenshots/${name}${dark ? "-dark" : ""}.png`;
      const pixels = await page.locator(tag).screenshot({ animations: "disabled" });
      if (!existsSync(out) || !readFileSync(out).equals(pixels)) writeFileSync(out, pixels);
    }
  }
  await page.close();
} finally {
  await browser.close();
}
