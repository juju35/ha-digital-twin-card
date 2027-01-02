# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- An automation or a script that is unavailable no longer lights its flows

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: data runs along the wires of the devices at work, from the room to the device.
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Digital Twin card (`custom:digital-twin-card`)** with three layouts: diagram (`diagram`), links (`flows`), devices (`nodes`).
- **Digital Twin Mini card (`custom:digital-twin-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **Live states** from any entity of Home Assistant.
- **Automations lit while they run**, not merely while they are enabled.
- The illustrated header shows the kinds of devices, wired to the house, in colour while one of their links is active.
- **Visual editor** for both cards, light and dark themes, 22 languages.
