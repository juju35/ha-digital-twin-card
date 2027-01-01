import assert from "node:assert/strict";
import { test } from "node:test";
import * as csstree from "css-tree";
import { distCode, mod } from "./source.mjs";

const { DT_CSS, twinScene } = mod;

test("all CSS rules parse cleanly with css-tree", () => {
  const errors = [];
  csstree.parse(DT_CSS, { onParseError: (err) => errors.push(err.message) });
  assert.deepEqual(errors, []);
});

test("charter: no filled buttons, 10 px tiles, 90 px banner, 40 px badge", () => {
  const ast = csstree.parse(DT_CSS);
  let buttonTransparent = false;
  let hoverTintOk = false;
  let tileRadiusOk = false;
  let bannerHeightOk = false;
  let badgeSizeOk = false;

  csstree.walk(ast, {
    visit: "Rule",
    enter(node) {
      const sel = csstree.generate(node.prelude);
      const block = csstree.generate(node.block);
      if (sel === "button" && block.includes("background:transparent")) buttonTransparent = true;
      if (sel === "button:hover" && block.includes("8%")) hoverTintOk = true;
      if (sel === ".tile" && block.includes("border-radius:10px")) tileRadiusOk = true;
      if (sel === ".banner" && block.includes("height:90px")) bannerHeightOk = true;
      if (sel === ".badge" && block.includes("width:40px") && block.includes("height:40px")) badgeSizeOk = true;
    },
  });

  assert.ok(buttonTransparent && hoverTintOk && tileRadiusOk && bannerHeightOk && badgeSizeOk);
});

test("the scene is drawn by day and by night, without round halos, and with ids of its own", () => {
  for (const night of [false, true]) {
    const svg = twinScene({ night, uid: "t1", ...{ types: [["light", true], ["sensor", false]] } });
    assert.ok(svg.includes('viewBox="0 0 520 90"'));
    assert.ok(!svg.includes("radialGradient"));
    assert.ok(!/undefined|NaN|@/.test(svg));
    assert.ok(svg.includes('id="t1-sky"') || svg.includes('id="t1sky"'));
    assert.ok(!twinScene({ night, uid: "t2", ...{ types: [["light", true], ["sensor", false]] } }).includes('"t1'));
  }
});

test("the scene follows what the card knows", () => {
  const scene = (types) => twinScene({ night: false, uid: "t1", types });
  const dashed = (svg) => svg.split('stroke-dasharray="2.4 2.4"').length - 1;
  assert.equal(dashed(scene([["light", true], ["lock", false]])) - dashed(scene([["light", true], ["lock", true]])), 1);
  const nodes = mod.resolveNodes({}, { nodes: [{ id: "a", entity_id: "light.a", state: "on" }, { id: "b", kind: "sensor" }, { id: "c" }] });
  const flows = mod.resolveFlows(nodes, { flows: [{ from: "a", to: "b" }] });
  assert.deepEqual(mod.deviceTypes(nodes, flows), [["light", true], ["sensor", true], ["device", false]]);
});

test("the ground bar keeps one plain colour: the veil behind the title stops above it", () => {
  const veil = mod.DT_CSS.match(/\.banner \.scrim \{([^}]*)\}/)[1];
  assert.match(veil, /inset: 0 0 8px;/);
});

test("the scene is never enlarged: on a wide card, its background goes on to the left", () => {
  assert.match(mod.DT_CSS, /\.banner \.scene \{[^}]*width: max\(100%, 520px\)/);
  assert.equal(distCode.includes("xMaxYMax slice"), false);
});

test("data only runs along the wires of the devices at work", () => {
  const scene = (state) => twinScene({ night: false, uid: "t1", ...state });
  assert.equal(scene({ types: [["light", true], ["lock", false]] }).split('class="data on0').length - 1, 3);
});
