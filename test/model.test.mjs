import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { resolveNodes, resolveFlows, normalizeConfig } = mod;

test("resolves nodes and flows from hass state", () => {
  const hass = {
    states: {
      "binary_sensor.door": { state: "on", attributes: { friendly_name: "Front Door" } },
      "light.entry": { state: "off", attributes: {} },
    },
  };
  const nodes = resolveNodes(hass, {
    nodes: [
      { id: "door", entity_id: "binary_sensor.door", kind: "sensor" },
      { id: "light", entity_id: "light.entry", kind: "device" },
    ],
  });
  assert.equal(nodes[0].active, true);
  assert.equal(nodes[1].active, false);

  const flows = resolveFlows(nodes, { flows: [{ from: "door", to: "light", kind: "command" }] });
  assert.equal(flows[0].active, true);
  assert.equal(normalizeConfig({ layout: "bad" }).layout, "diagram");
});
