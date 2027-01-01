// Generates light + dark screenshots for ha-digital-twin-card and the GIFs of its header (needs ffmpeg; run in CI by the Screenshots workflow).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { recordGif } from "./gif.mjs";

// The example of the README, with the states of its entities.
const MOCK_CFG = {
  "nodes": [
    {
      "id": "pir",
      "name": "Porch PIR",
      "kind": "sensor",
      "entity_id": "binary_sensor.porch_motion",
      "x": 52,
      "y": 28
    },
    {
      "id": "rule",
      "name": "Welcome Rule",
      "kind": "automation",
      "entity_id": "automation.welcome",
      "x": 162,
      "y": 60
    },
    {
      "id": "lamp",
      "name": "Entry Lamp",
      "entity_id": "light.entry",
      "x": 268,
      "y": 28
    }
  ],
  "flows": [
    {
      "from": "pir",
      "to": "rule",
      "kind": "trigger"
    },
    {
      "from": "rule",
      "to": "lamp",
      "kind": "turn_on"
    }
  ]
};
const MOCK_STATES = {
  "binary_sensor.porch_motion": {
    "state": "on",
    "attributes": {}
  },
  "automation.welcome": {
    "state": "on",
    "attributes": {
      "current": 1
    }
  },
  "light.entry": {
    "state": "on",
    "attributes": {}
  }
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

  // The captures do not follow the calendar.
  await page.clock.setFixedTime(new Date("2027-01-02T10:00:00"));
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

  // The colours of the light or the dark theme, for the page and the card.
  const paint = (dark) =>
    page.evaluate((dark) => {
      document.body.style.setProperty("--bg", dark ? "#11151b" : "#eef1f5");
      document.body.style.setProperty("--card-background-color", dark ? "#1c2128" : "#ffffff");
      document.body.style.setProperty("--primary-text-color", dark ? "#e6ebf2" : "#1c222b");
      document.body.style.setProperty("--secondary-text-color", dark ? "#9aa6b5" : "#5a6577");
    }, dark);

  const shots = [
    ["diagram", "digital-twin-card", { ...MOCK_CFG, layout: "diagram" }],
    ["flows", "digital-twin-card", { ...MOCK_CFG, layout: "flows" }],
    ["nodes", "digital-twin-card", { ...MOCK_CFG, layout: "nodes" }],
    ["mini", "digital-twin-mini-card", { ...MOCK_CFG, layout: "diagram" }],
  ];

  for (const [name, tag, config] of shots) {
    for (const dark of [false, true]) {
      await paint(dark);
      await page.evaluate(
        async ({ tag, config, dark, states }) => {
          const el = document.createElement(tag);
          el.setConfig(config);
          const hass = {
            language: "en",
            states,
            themes: { darkMode: dark },
          };
          el.hass = hass;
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
        { tag, config, dark, states: MOCK_STATES },
      );

      const out = `screenshots/${name}${dark ? "-dark" : ""}.png`;
      const pixels = await page.locator(tag).screenshot({ animations: "disabled" });
      if (!existsSync(out) || !readFileSync(out).equals(pixels)) writeFileSync(out, pixels);
    }
  }
  // What moves in the header: one GIF per animation.
  const gifs = [
    ["flows", 1500, MOCK_CFG],
  ];
  // Wide enough for the whole scene: a narrow card hides its left part.
  await page.setViewportSize({ width: 552, height: 800 });
  for (const [name, period, config] of gifs) {
    for (const dark of [false, true]) {
      await paint(dark);
      await page.evaluate(
        async ({ config, dark, states }) => {
          const el = document.createElement("digital-twin-card");
          el.setConfig(config);
          el.hass = { language: "en", states, themes: { darkMode: dark } };
          document.getElementById("root").replaceChildren(el);
          await new Promise((r) => setTimeout(r, 80));
        },
        { config, dark, states: MOCK_STATES },
      );
      await recordGif(page, "digital-twin-card", `screenshots/${name}${dark ? "-dark" : ""}.gif`, period);
    }
  }
  await page.close();
} finally {
  await browser.close();
}
