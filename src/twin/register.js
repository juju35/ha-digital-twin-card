import { pickerDefine } from "../card-picker.js";
import { DigitalTwinCard } from "./card.js";
import { DigitalTwinCardEditor } from "./editor.js";
import { DigitalTwinMiniCard } from "./mini.js";

const DIGITAL_TWIN_CARD_VERSION = "__VERSION__";

pickerDefine("digital-twin-card-editor", DigitalTwinCardEditor);
for (const [type, Card] of [
  ["digital-twin-card", DigitalTwinCard],
  ["digital-twin-mini-card", DigitalTwinMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: DIGITAL_TWIN_CARD_VERSION,
    name: type === "digital-twin-card" ? "Live Device Map" : "Live Device Map Mini",
    preview: true,
    description: "Watch commands and state changes travel between devices and automations on a live diagram",
    documentationURL: "https://github.com/juju35/ha-digital-twin-card",
  });
}

console.info(`%c HA-DIGITAL-TWIN-CARD %c v${DIGITAL_TWIN_CARD_VERSION} `, "background:#0891b2;color:#fff;font-weight:700", "");
