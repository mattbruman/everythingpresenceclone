# Everything Presence Clone

DIY LD2450 mmWave presence sensors running the **Everything Presence Grid**
firmware (clintongormley's zone-engine firmware for the Everything Presence
Pro/Lite), so the devices work with the
[Everything Presence Grid](https://github.com/clintongormley/everything-presence-pro-grid)
Home Assistant integration and its grid panel (live overview, heatmap,
detection zones, device groups).

| File | Board | Radar wiring |
|------|-------|--------------|
| `lab-presence.yaml` | WEMOS D1 Mini ESP32 | TX→GPIO16, RX→GPIO32 |
| `lab-presence-2.yaml` | WEMOS S2 Mini (ESP32-S2) | TX→GPIO4, RX→GPIO6 |

Both: LD2450 at 256000 baud, 5V and GND shared.

## Layout

- `lab-presence*.yaml` — the device configs (substitutions set the name and
  UART pins per board; both share everything else)
- `common/` — the Grid firmware packages, vendored from
  [`everything-presence-pro-grid/firmware/common`](https://github.com/clintongormley/everything-presence-pro-grid/tree/main/firmware/common)
  and adapted (see file headers for the deltas)
- `components/epp/` — the Grid zone-engine ESPHome external component,
  vendored verbatim
- `lib/` — the zone engine and helper libraries it builds against

Compared to the upstream Lite build, these DIY configs drop the hardware the
boards don't have (BH1750 illuminance, SCD40 CO2, status LED) and update the
`has_*` capability flags to match, so the panel hides the absent controls.
The GPIO17→(GPIO32/GPIO6) UART TX pin change is carried through the
`${uart_tx_pin}` substitution.

## Flashing

1. Copy this folder's contents into your ESPHome config directory (keep
   `lab-presence*.yaml`, `common/`, `components/` and `lib/` together) and add
   your `secrets.yaml` (`wifi_ssid`, `wifi_password`).
2. Install over USB the first time; OTA after that.

Requires ESPHome 2026.10.2 or newer (enforced by the config).

## Home Assistant setup

1. Install the **Everything Presence Grid** integration (HACS custom
   repository: `clintongormley/everything-presence-pro-grid`) and its panel.
2. Add each device; the panel discovers targets, zones and the heatmap over
   the ESPHome API. Detection zones and calibration are drawn in the panel
   (there is no on-device zone config — the zone engine is driven by the
   integration).

## Updating firmware

**Use the ESPHome dashboard, not the panel's firmware updater.** The
`set_update_manifest` action is stubbed on purpose: upstream release binaries
are built for genuine EP Lite/Pro UART pinouts and would stop the radar
working on these boards. When the upstream firmware changes, pull the updated
`common/`, `components/` and `lib/` files into this repo and rebuild.

## Notes

- The upstream web flasher / flash-firmware tab targets genuine EP hardware;
  don't use them on these boards for the same pinout reason.
- The fork's license (see `LICENSE` upstream) applies to the vendored
  firmware; this repo's own additions follow it.
