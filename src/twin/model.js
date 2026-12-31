// Data model for ha-digital-twin-card: live nodes, command/state flows, and entity state binding.

const LAYOUTS = new Set(["diagram", "flows", "nodes"]);

export function resolveNodes(hass, config = {}) {
  const raw = Array.isArray(config.nodes) ? config.nodes : [];
  return raw.map((n, idx) => {
    const id = n.id || n.entity_id || `node-${idx}`;
    const st = n.entity_id ? hass?.states?.[n.entity_id] : null;
    const state = st ? st.state : n.state || "idle";
    const active = state === "on" || state === "active" || state === "triggered";
    return {
      id,
      name: n.name || st?.attributes?.friendly_name || id,
      kind: n.kind || "device",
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
  const raw = Array.isArray(config.flows) ? config.flows : [];
  return raw.map((f, idx) => {
    const from = byId.get(f.from);
    const to = byId.get(f.to);
    const active = Boolean(f.active || from?.active || to?.active);
    return {
      id: f.id || `flow-${idx}`,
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
    nodes: Array.isArray(config.nodes) ? config.nodes : [],
    flows: Array.isArray(config.flows) ? config.flows : [],
  };
}
