import { DigitalTwinCard } from "./card.js";

export class DigitalTwinMiniCard extends DigitalTwinCard {
  mini = true;

  static getConfigElement() {
    const editor = DigitalTwinCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
