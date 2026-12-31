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
| Live Device Map | `custom:digital-twin-card` | Full card with three layouts: `diagram`, `flows`, `nodes` |
| Live Device Map Mini | `custom:digital-twin-mini-card` | Compact 90 px illustrated header with expandable zoom button |

## Features

- **Three layouts**: `diagram`, `flows`, `nodes`
- **Mini card** (`custom:digital-twin-mini-card`) with expandable `.zoom` toggle
- **Visual editor** for title, layout, illustration theme, and mini card behavior
- **90 px illustrated day/night SVG header** with light/dark theme support
- **22 languages** with English inline and 21 lazy-loaded translation bundles

## Prerequisites

- Home Assistant 2024.1.0 or newer.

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

```yaml
type: custom:digital-twin-card
layout: diagram # diagram | flows | nodes
illustration: true
illustration_theme: auto # auto | day | night
```

## Screenshots

| Diagram | Flows | Nodes | Mini |
| --- | --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/diagram-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/diagram.png" alt="Live Device Map diagram" width="200"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/flows-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/flows.png" alt="Live Device Map flows" width="200"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/nodes-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/nodes.png" alt="Live Device Map nodes" width="200"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/mini-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-digital-twin-card/main/screenshots/mini.png" alt="Live Device Map mini" width="200"></picture> |

## How it works

Nodes bind to Home Assistant entities and highlight active command/state flows on the live SVG diagram. Only configured node entities trigger redraws, preserving scroll position and keeping the same `<ha-card>` element.

## Development

```bash
npm ci
npm run check
npm test
```

Screenshots are generated automatically by the **Screenshots** workflow via `npm run screenshots`.

### Releasing

1. Bump `version` in `package.json` (and `package-lock.json`)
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
