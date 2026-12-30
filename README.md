# Octonion Arcade

![The Octonion Arcade front page, with Iron Frontier 64 featured above a gallery of six games](docs/screenshots/arcade.webp)

**[Play it at arcade.octonion.io](https://arcade.octonion.io/)**

Six small games in one static site. To run it yourself, start a local server from this directory with `python -m http.server 8195 --bind 127.0.0.1 --directory public`, then open [the arcade](http://127.0.0.1:8195/).

| Game | Direct route | Controls |
| --- | --- | --- |
| Night Shift | /#race | Arrows or A/D, or hold either side. P pauses and M toggles sound. |
| Dungeon Descent | /#dungeon | Click to start, WASD to move, mouse to aim, Shift for fine aim. |
| Dungeon Descent 64K | /#dungeon-64k | Click to start, WASD to move, mouse to aim and fire. |
| [Iron Frontier 64](https://arcade.octonion.io/#iron-frontier-64) | /#iron-frontier-64 | Drag to select, right-click to move or attack. Space pauses. |
| Air Mail | /#flight | Arrows or hold either side to fly through the rings. |
| Palm Circuit | /#circuit | Arrows or touch controls. Follow the gold marker. |

The gallery follows the system's light or dark setting, and the button in the header overrides it. The games always stay dark.

## Game sizes

A typical 12-megapixel phone photo takes up about 3 MB. This is how many copies of each game would fit in the same space.

| Game | Size | Copies per phone photo |
| --- | ---: | ---: |
| Air Mail | 4.8 KiB | about 610 |
| Palm Circuit | 7.1 KiB* | about 410 |
| Night Shift | 10.6 KiB | about 275 |
| Dungeon Descent | 12.9 KiB | about 225 |
| Dungeon Descent 64K | 27.8 KiB | about 105 |
| Iron Frontier 64 | 62.6 KiB | about 47 |

The five browser games add up to about 118 KiB, so one photo has room for about 24 copies of all five.

Browser game sizes are for the whole game, zipped: code, graphics and sound.<br>
\* The cartridge alone. Palm Circuit also needs the shared CastlePalm runtime, which brings it to about 556 KiB zipped, or five copies per photo.

## Screenshots

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/night-shift-sunset.webp" alt="Night Shift: a red coupe passes an Air Mail van at sunset"></td>
    <td width="33%"><img src="docs/screenshots/night-shift-midnight.webp" alt="Night Shift: rain, a full moon and a helicopter searchlight ten seconds from the finish"></td>
    <td width="33%"><img src="docs/screenshots/air-mail.webp" alt="Air Mail: a red plane heads for the second ring beside a snowy peak"></td>
  </tr>
  <tr>
    <td align="center"><b>Night Shift</b> at sunset</td>
    <td align="center"><b>Night Shift</b> after dark</td>
    <td align="center"><b>Air Mail</b></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/dungeon-descent.webp" alt="Dungeon Descent: a fireball flies at one of two ghouls in a brick hall"></td>
    <td><img src="docs/screenshots/dungeon-descent-64k.webp" alt="Dungeon Descent 64K: a horned ghoul advances past banners and stained glass in Sunfall Abbey"></td>
    <td><img src="docs/screenshots/palm-circuit.webp" alt="Palm Circuit: crossing the chequered start line, with the track map and first gold marker above"></td>
  </tr>
  <tr>
    <td align="center"><b>Dungeon Descent</b></td>
    <td align="center"><b>Dungeon Descent 64K</b></td>
    <td align="center"><b>Palm Circuit</b></td>
  </tr>
</table>

[![Iron Frontier 64 defending the Frostline base in Last Stand](docs/screenshots/iron-frontier-64.webp)](https://arcade.octonion.io/#iron-frontier-64)

**[Play Iron Frontier 64](https://arcade.octonion.io/#iron-frontier-64)** · [Source and field guide](https://github.com/EdwardAThomson/iron-frontier-64)

The arcade uses the standalone [v1.0.2 game](https://github.com/EdwardAThomson/iron-frontier-64/tree/6d80641c8fe6c38aa151597d426d3cf448623f4a). To update it, copy the new release’s `index.html` to `public/iron-frontier-64/` and check its ZIP size against the gallery label.

## Deployment

Serve the contents of `public/` at the site root. The included Wrangler configuration serves all six games as static assets on one Cloudflare Worker. No build command is required. Run `python pack.py` to verify Night Shift's 13 KiB limit and produce the standalone game and site ZIPs.

## Updating Dungeon Descent

The source projects are [Dungeon Descent](https://github.com/EdwardAThomson/dungeon-descent) and [Dungeon Descent 64K](https://github.com/EdwardAThomson/dungeon-descent-64k). The arcade includes playable release builds. The edition names describe size budgets. The gallery shows measured ZIP sizes.

1. Review the desired upstream revision and update its full commit ID in `refresh.py`.
2. Run `python refresh.py` with Git, Node.js and npm installed. This executes the pinned upstream build scripts in temporary directories, checks the ZIPs and refreshes both games and size labels.
3. Update the Game sizes table in this README if a size label changed.
4. Review the diff and test the games before committing the release. The 64K cover comes from the upstream Sunfall Abbey screenshot.

## Testing and credits

Install Chrome and run `npm install --no-save --package-lock=false playwright`. Run `node test.cjs` for the gallery and game launcher, and `node race-test.cjs` for Night Shift controls, sound and race outcomes.

Palm Circuit uses the CastlePalm Mode 7 cartridge and a browser time trial. The cartridge size excludes the shared runtime and overlay. The overlay reads cartridge-specific memory addresses. Retest it when updating the cartridge. See the [CastlePalm noncommercial license](public/circuit/LICENSE.md).
