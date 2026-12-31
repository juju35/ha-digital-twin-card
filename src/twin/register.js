import { pickerDefine } from "../card-picker.js";
import { DigitalTwinCard } from "./card.js";
import { DigitalTwinMiniCard } from "./mini.js";
import { DigitalTwinCardEditor } from "./editor.js";

if (!customElements.get("digital-twin-card-editor")) {
  customElements.define("digital-twin-card-editor", DigitalTwinCardEditor);
}
pickerDefine("digital-twin-card", DigitalTwinCard, "Live Device Map", "Watch commands and state changes travel between devices and automations on a live diagram.");
pickerDefine("digital-twin-mini-card", DigitalTwinMiniCard, "Live Device Map (Mini)", "Compact live device map header with expandable flow diagram.", false);
