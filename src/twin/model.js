// Data model for ha-digital-twin-card: live nodes, command/state flows, and entity state binding.

const LAYOUTS = new Set(["diagram", "flows", "nodes"]);

const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

// The symbol of a device in the header, from the domain of its entity, or from what its kind says.
const TYPES = [
  ["light", /^light\b/],
  ["lock", /^(lock|alarm_control_panel|alarm)\b/],
  ["automation", /^(automation|script|scene|rule)\b/],
  ["climate", /^(climate|water_heater|humidifier|fan|thermostat)\b/],
  ["switch", /^(switch|input_boolean|plug|cover|valve)\b/],
  ["sensor", /^(binary_sensor|sensor|event|device_tracker|person)\b/],
];
const deviceType = (node) => TYPES.find(([, test]) => test.test(node.entity_id || node.kind || ""))?.[0] ?? "device";

// The first four kinds of devices, and whether one of them has an active link.
export function deviceTypes(nodes, flows) {
  const linked = new Set(flows.filter((f) => f.active).flatMap((f) => [f.source, f.target]));
  const types = new Map();
  for (const node of nodes) types.set(node.type, Boolean(types.get(node.type) || linked.has(node.id)));
  return [...types].slice(0, 4);
}

export function resolveNodes(hass, config = {}) {
  return rows(config.nodes).map((n, idx) => {
    const id = n.id || n.entity_id || `node-${idx}`;
    const st = n.entity_id ? hass?.states?.[n.entity_id] : null;
    const state = st ? st.state : n.state || "idle";
    // An automation or a script is « on » when it is enabled: it is active while it runs.
    const runs = /^(automation|script)\./.test(n.entity_id || "");
    const available = state !== "unavailable" && state !== "unknown";
    const active = available && (runs ? Number(st?.attributes?.current) > 0 : state === "on" || state === "active" || state === "triggered");
    return {
      id,
      name: n.name || st?.attributes?.friendly_name || id,
      kind: n.kind || "device",
      type: deviceType(n),
      state,
      active,
      x: Number.isFinite(Number(n.x)) ? Number(n.x) : 48 + ((idx * 105) % 220),
      y: Number.isFinite(Number(n.y)) ? Number(n.y) : idx % 2 === 0 ? 28 : 66,
      tone: active ? "ok" : "idle",
    };
  });
}

export function resolveFlows(nodes = [], config = {}) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  return rows(config.flows).map((f, idx) => {
    const from = byId.get(f.from);
    const to = byId.get(f.to);
    const active = typeof f.active === "boolean" ? f.active : Boolean(from?.active || to?.active);
    return {
      id: f.id || `flow-${idx}`,
      source: f.from,
      target: f.to,
      from: from?.name || f.from || "Source",
      to: to?.name || f.to || "Target",
      x1: from?.x ?? 50,
      y1: from?.y ?? 28,
      x2: to?.x ?? 240,
      y2: to?.y ?? 66,
      kind: f.kind || "command",
      active,
      tone: active ? "ok" : "idle",
    };
  });
}

export function normalizeConfig(config = {}) {
  const layout = LAYOUTS.has(config.layout) ? config.layout : "diagram";
  const theme = ["auto", "day", "night"].includes(config.illustration_theme) ? config.illustration_theme : "auto";
  return {
    ...config,
    layout,
    illustration: config.illustration !== false,
    illustration_theme: theme,
    zoom: config.zoom !== false,
    nodes: rows(config.nodes),
    flows: rows(config.flows),
  };
}
