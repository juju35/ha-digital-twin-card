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

test("a flow said idle stays idle, and an automation is active while it runs", () => {
  const states = (current) => ({ states: { "automation.x": { state: "on", attributes: { current } } } });
  const config = { nodes: [{ id: "a", entity_id: "automation.x" }], flows: [{ from: "a", to: "b", active: false }] };
  assert.equal(resolveNodes(states(0), config)[0].active, false);
  assert.equal(resolveNodes(states(1), config)[0].active, true);
  assert.equal(resolveFlows(resolveNodes(states(1), config), config)[0].active, false);
});

test("unavailable scripts with a stale run count cannot light a flow", () => {
  const nodes = resolveNodes({ states: { "script.a": { state: "unavailable", attributes: { current: 1 } } } }, {
    nodes: [{ entity_id: "script.a" }, { entity_id: "light.b" }],
  });
  assert.equal(resolveFlows(nodes, { flows: [{ from: "script.a", to: "light.b" }] })[0].active, false);
  assert.equal(resolveNodes({}, { nodes: [{ state: "on" }] })[0].active, true);
});
