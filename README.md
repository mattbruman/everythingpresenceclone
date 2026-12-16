# Everything Presence Clone

LD2450 mmWave presence sensor on a WEMOS D1 Mini ESP32, running the
[Everything Presence Lite](https://github.com/Everythingsmarthome/everything-presence-lite)
LD2450 firmware so it works out of the box with the Everything Presence One /
Lite Home Assistant dashboard and the **Everything Presence mmWave
Configurator** add-on.

## Flashing

1. Add `lab-presence.yaml` to your ESPHome dashboard (or upload it to
   `<config>/lab-presence.yaml`).
2. Add a `secrets.yaml` next to it with your `wifi_ssid` and `wifi_password`.
3. Install over USB the first time; OTA after that.

## Wiring

| LD2450 | WEMOS D1 Mini ESP32 |
|--------|---------------------|
| 5V     | 5V                  |
| GND    | GND                 |
| TX     | GPIO16 (RX)         |
| RX     | GPIO32 (TX)         |

## Home Assistant setup

The firmware exposes exactly the entity set the Everything Presence tooling
expects (`Occupancy`, `Zone 1-4 Occupancy`, `Target 1-3 X/Y/Speed/...`,
`Polygon Zone/Exclusion/Entry`, `Max Distance`, off delays, entry/exit logic,
`mmWave Firmware`, etc.), so:

- The **Everything Presence mmWave Configurator** add-on discovers the device
  and its zones/targets automatically once you add it as a room.
- The Everything Presence One / Lite dashboard cards bind to the entities by
  name.

## Notes

- The mmWave firmware is vendored from
  [`everythingsmarthome/everything-presence-lite`
  `common/ld2450-base.yaml`](https://github.com/Everythingsmarthome/everything-presence-lite/blob/main/common/ld2450-base.yaml)
  (MIT), adapted here to a single file and to this board's UART pins
  (TX GPIO17 → GPIO32).
- The `everything-presence-one.yaml` upstream project targets the EP1's own
  SEN0395-based hardware; this repo uses the LD2450 (EP1 *Lite*) firmware
  instead, which matches this sensor.
