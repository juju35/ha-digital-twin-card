import { DT_ICONS, svgPath, twinScene, zoomButton } from "./scene.js";
import { DT_CSS } from "./styles.js";
import { normalizeConfig, resolveFlows, resolveNodes } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const dtWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

export const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class DigitalTwinCard extends HTMLElement {
  static getStubConfig() {
    return {
      layout: "diagram",
      nodes: [
        { id: "motion", name: "Hall Motion", kind: "sensor", state: "on", x: 54, y: 30 },
        { id: "auto", name: "Hallway Rule", kind: "automation", state: "triggered", x: 160, y: 58 },
        { id: "light", name: "Hall Light", kind: "device", state: "on", x: 266, y: 30 },
      ],
      flows: [
        { from: "motion", to: "auto", kind: "state", active: true },
        { from: "auto", to: "light", kind: "command", active: true },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("digital-twin-card-editor");
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `dt${++uidSeq}`;
    this._content = null;
    this._hassSig = null;
    this.open = false;
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._content = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = [...(this._config.nodes || [])].map((x) => x.entity_id).filter(Boolean);
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode), ...ids.map((id) => hass?.states?.[id])];
    if (this._hassSig && sig.length === this._hassSig.length && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    this._render();
  }

  disconnectedCallback() {
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${DT_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => {
        const zoom = ev.target.closest(".zoom");
        if (zoom) {
          ev.stopPropagation();
          this.open = !this.open;
          this._render();
          if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
        }
      });
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _t(key) {
    return dtWords(this._hass)[key] ?? STRINGS.en[key] ?? key;
  }

  _diagramBody(nodes, flows) {
    if (!nodes.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    const lines = flows
      .map(
        (f) => `<line x1="${f.x1}" y1="${f.y1}" x2="${f.x2}" y2="${f.y2}" stroke="${f.active ? "#15803d" : "#64748b"}" stroke-width="2.5" stroke-dasharray="${f.active ? "none" : "4 4"}"/>`,
      )
      .join("");
    const dots = nodes
      .map(
        (n) => `<circle cx="${n.x}" cy="${n.y}" r="8" fill="${n.active ? "#0891b2" : "#64748b"}"/>
          <text x="${n.x}" y="${n.y + 18}" text-anchor="middle" font-size="9" fill="currentColor">${esc(n.name)}</text>`,
      )
      .join("");
    const mapTile = `<div class="tile"><svg class="mapsvg" viewBox="0 0 320 92">${lines}${dots}</svg></div>`;
    return `<div class="list">${mapTile}${this._flowsList(flows)}</div>`;
  }

  _flowsList(flows) {
    return flows
      .map(
        (f) => `<div class="tile tone-${f.tone}">
          <div class="kv"><strong>${esc(f.from)} → ${esc(f.to)}</strong><span class="sbadge">${esc(f.active ? this._t("active") : this._t("idle"))}</span></div>
          <div class="kv" style="margin-top:3px"><span>${esc(f.kind)}</span></div>
        </div>`,
      )
      .join("");
  }

  _flowsBody(flows) {
    if (!flows.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="list">${this._flowsList(flows)}</div>`;
  }

  _nodesBody(nodes) {
    if (!nodes.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="grid">${nodes
      .map(
        (n) => `<div class="tile tone-${n.tone}">
          <div class="kv"><strong>${esc(n.name)}</strong><span class="sbadge">${esc(n.state)}</span></div>
          <div class="kv" style="margin-top:3px"><span>${esc(n.kind)}</span></div>
        </div>`,
      )
      .join("")}</div>`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const nodes = resolveNodes(hass, cfg);
    const flows = resolveFlows(nodes, cfg);
    const activeFlows = flows.filter((f) => f.active).length;
    const tone = activeFlows > 0 ? "ok" : "idle";

    const title = cfg.title || this._t("card_title");
    const sub = `${nodes.length} ${this._t("nodes_short")} · ${activeFlows}/${flows.length} ${this._t("flows_short")}`;
    const pillTxt = activeFlows > 0 ? `${activeFlows} ${this._t("active")}` : this._t("idle");

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}">
      ${cfg.illustration ? `${twinScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(DT_ICONS.hub)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

    let body = "";
    if (!this.mini || this.open) {
      const inner =
        cfg.layout === "flows"
          ? this._flowsBody(flows)
          : cfg.layout === "nodes"
            ? this._nodesBody(nodes)
            : this._diagramBody(nodes, flows);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), `${header}${body}`);
  }
}
