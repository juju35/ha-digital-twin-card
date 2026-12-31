import { DigitalTwinCard } from "./card.js";

export class DigitalTwinMiniCard extends DigitalTwinCard {
  constructor() {
    super();
    this.mini = true;
    this.open = false;
  }
}
