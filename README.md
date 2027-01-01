# ha-digital-twin-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-digital-twin-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-digital-twin-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-digital-twin-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-digital-twin-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-digital-twin-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-digital-twin-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-digital-twin-card)](https://github.com/juju35/ha-digital-twin-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-digital-twin-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/images/icon.svg" alt="Live Device Map Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-digital-twin-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Watch commands and state changes travel between devices and automations on a live diagram.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-digital-twin-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Digital Twin | `custom:digital-twin-card` | The illustrated header, then one of three layouts: `diagram`, `flows`, `nodes` |
| Digital Twin Mini | `custom:digital-twin-mini-card` | The header alone; a button unfolds the full card |

## Features

- **Live states** from any entity of Home Assistant
- **Automations lit while they run**, not merely while they are enabled
- The illustrated header shows the kinds of devices, wired to the house, in colour while one of their links is active
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- No external dependency: the scenes and the icons are drawn in SVG

### Digital Twin

- **Diagram (`diagram`)**: The devices and automations you place, and the links between them, lit while they are active.
- **Links (`flows`)**: Each link, from its source to its target.
- **Devices (`nodes`)**: Each device with its state.

### Digital Twin Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

| Integration | What the cards read |
|---|---|
| Any entity | Its state: `on`, `active` or `triggered` lights it |
| [Automations](https://www.home-assistant.io/docs/automation/) and [scripts](https://www.home-assistant.io/integrations/script/) | Lit while they run |

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- Nothing else is required: the devices and their links are written in the options.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-digital-twin-card&category=plugin)

Then click **Install** and restart Home Assistant.

Or manually:

1. Go to **Settings → Marketplace → Add from link**
2. Paste `https://github.com/juju35/ha-digital-twin-card`
3. Select **Dashboard** and click **Add**
4. Click **Install** (resource URL: `/local/community/ha-digital-twin-card/digital-twin-card.js`)

### Manual

1. Download `digital-twin-card.js` and the `digital-twin-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-digital-twin-card/releases/latest)
2. Copy them all to `/config/www/`
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add `/local/digital-twin-card.js` as **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:digital-twin-card
```

### Full example

```yaml
type: custom:digital-twin-card
layout: diagram
nodes:
  - id: pir
    name: Porch PIR
    kind: sensor
    entity_id: binary_sensor.porch_motion
    x: 52
    y: 28
  - id: rule
    name: Welcome Rule
    kind: automation
    entity_id: automation.welcome
    x: 162
    y: 60
  - id: lamp
    name: Entry Lamp
    entity_id: light.entry
    x: 268
    y: 28
flows:
  - from: pir
    to: rule
    kind: trigger
  - from: rule
    to: lamp
    kind: turn_on
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Live Device Map` | Title of the card |
| `layout` | both | `diagram` | `diagram`, `flows` or `nodes` |
| `nodes` | both | — | **YAML only.** The devices and automations (see below) |
| `flows` | both | — | **YAML only.** The links between them (see below) |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | Data runs along the wires of the devices at work, from the room to the device. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of a device (`nodes`)

| Key | Default | Description |
|---|---|---|
| `id` | the entity | Name used by the links |
| `entity_id` | — | The entity of its state |
| `name` | that of the entity | Name |
| `kind` | `device` | Shown as written |
| `x`, `y` | spread out | Place on the diagram: `x` from 0 to 320, `y` from 0 to 90 |
| `state` | `idle` | State written by hand, without an entity |

### Keys of a link (`flows`)

| Key | Default | Description |
|---|---|---|
| `from`, `to` | — | `id` of the two ends |
| `kind` | `command` | Shown as written |
| `active` | Auto | `true` or `false`; without it, lit when one of its ends is |

## Screenshots

### Animations

Data runs along the wires of the devices at work:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/flows.gif" alt="data runs along the wires of the devices at work, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/flows-dark.gif" alt="data runs along the wires of the devices at work, dark" width="380"> |

### Digital Twin

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/diagram.png" alt="Digital Twin, diagram, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/diagram-dark.png" alt="Digital Twin, diagram, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/flows.png" alt="Digital Twin, links, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/flows-dark.png" alt="Digital Twin, links, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/nodes.png" alt="Digital Twin, devices, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/nodes-dark.png" alt="Digital Twin, devices, dark" width="380"> |

### Digital Twin Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/mini.png" alt="Digital Twin Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/mini-dark.png" alt="Digital Twin Mini, dark" width="380"> |

## How it works

The card draws what you describe: it does not discover the links between your devices by itself.

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-digital-twin-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The cards follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-digital-twin-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
