<p align="center"><img src="icons/icon-192.png" width="120" alt="Planet Racers icon"></p>

# Planet Racers

Hover racing across the solar system. Fly twin-engine racers flat out through canyons and under stone arches, drift through corners to charge your boost, and race on Earth, the Moon, Mars and Jupiter. It's built for phones held sideways and also works with a keyboard.

**▶ Play it:** https://a-clausing.github.io/planet-racers/

## Install it like an app

Open the link above on your phone, then:

- **iPhone (Safari):** tap Share → **Add to Home Screen**.
- **Android (Chrome):** tap ⋮ → **Install app** (or **Add to Home screen**).

It opens full screen, landscape, with its own icon. After the first visit it also works offline.

### Updates

Every push to `main` deploys automatically (see `.github/workflows/pages.yml`). The deploy stamps a version into the game and writes `version.json`. The game checks for a newer version when it opens, when you come back to it and every few minutes. It installs the update on a menu screen, never mid-race, then shows **"Updated! You're playing the newest version"**. The current version is shown at the bottom of the home screen.

## Race friends online

Tap **Race friends** on the home screen.

1. One player taps **Host a race** and gets a 4-character room code. **Invite friends** shares the code and a join link.
2. Friends open the game on their own phones, tap **Race friends**, enter the code and tap **Join**. Opening the invite link fills the code in for you.
3. The host picks the planet and taps **Start race**. Up to 4 racers; AI racers fill any empty spots.

After the race the host can take everyone **Back to lobby** for a rematch.

Phones connect directly to each other using [PeerJS](https://peerjs.com/) (its free public service introduces the phones). The host's phone relays messages and runs the AI racers, so the race ends if the host leaves. A slow connection can make other racers look a little jumpy.

## Planet Racers 64 (retro version)

A separate, retro take on the game lives in [`retro/index.html`](retro/index.html) and plays at **https://a-clausing.github.io/planet-racers/retro/**. It's a single self-contained file in the style of a 1999 console racer:

- Drawn at about 240 lines tall and scaled up with chunky pixels, low-poly worlds, heavy fog and a pixel font.
- Jet racers with twin rear jets and a glowing hover edge, top speeds around 600 mph, 3 laps against 7 rivals.
- Controls: slide anywhere on the left half to steer (gas is always on). On the right, BRAKE (hold while steering to power-slide) and BLASTER (tap or hold to fire left and right blasters in turn). Coming out of a power-slide fires an automatic boost: longer, smoother slides give bigger boosts.
- Blaster hits chip engine health and nudge rivals a little; some rivals shoot back. Hold the wrench button to repair.
- Wide open courses with no painted road, stripes or marker flags: canyon walls, sand and snow banks, sandbars through the sea and a rock ridge over lava show the way. Easy steering with a gentle assist that lines the pod up with the course when you let go.
- Four worlds: **Sunscar Canyon** (Ozzara, desert), **Frostfang Run** (Glacis, ice), **Tidewalk Circuit** (Thalor, sandbars through the sea and a glass tunnel) and **Molten Mines** (Vulkor, lava and conveyor belts). Each has a hidden shortcut, a big jump and a hazard section.
- Three circuits (Dust, Comet and Inferno Cups) with points and prize money, fair-split or winner-takes-all prizes, and Grunko's Junkyard for 7 upgrades (new or cheaper used parts).
- **Racers, not pilots:** you own racers, paint them with any main and stripe colours in the Garage, and upgrade each one separately. The first model is the **Arrow** jet racer; more models can be bought at the Junkyard as they're added. Rivals fly their own colours (Crimson, Cobalt, Jade, Violet, Gold, Silver, Onyx), each with a racing style.
- **Practice mode** (Home → Practice): free laps on any track with or without rivals, a lap timer with best lap, and a TUNE panel with sliders for steering sensitivity, turn speed, top speed, acceleration, grip, power-slide turn, steering assist, camera distance/height and speed zoom. Settings save and apply to real races.
- Progress saves on the device (`localStorage`).

## How to play

| | Phone | Keyboard |
|---|---|---|
| Steer | Touch anywhere on the left half and slide left or right | ← → or A D |
| Gas | Always on | Always on |
| Brake / drift | **Brake** button. Hold it while turning to drift | ↓ or S |
| Boost | **Boost** button. Spends your boost bar | Space |
| Pause | Pause button at the bottom | Esc or P |

- **Drift to charge boost.** Hold Brake while turning at speed. The longer you hold a drift, the faster it charges: cyan, then orange after 1 second, then purple after 2 seconds.
- **Boost is locked until "Go!"** Tap it right on Go for a jump start (you begin with half a second of boost).
- **There's no road.** Glowing beacon posts mark the edges of the course, and canyon walls close in on both sides. Past the beacons you slow down; stray too far and you're sent back, at zero speed.
- **Walls.** Glance off a canyon wall and you scrape along it. Hit one head-on at speed (or an arch leg, or a rock) and you crash.
- **Cyan pads** give a free speed burst. **Yellow-striped ramps** launch you into the air.
- **Tilt steering** is in *How to play*. It works when the game runs from this site; it doesn't work inside the Claude preview.

## Aliens

Pick a driver first. You race the other three as rivals.

| Alien | From | Personality | Perk |
|---|---|---|---|
| Jax | Earth | Hotshot kid pilot who learned to fly before walking | +1 Acceleration |
| Lumi | The Moon | Sleepy moon-bunny who somehow drifts better than anyone awake | +1 Drift charge |
| Rusk | Mars | Scrappy canyon racer made of red rock; never backs down | +1 Top speed |
| Gusto | Jupiter | Big gassy cloud creature who puffs up huge when angry | +1 Toughness |

Drivers sit in the cockpit, turn their heads into corners, and pop speech bubbles with little alien voices when they get hit or land a hit on you.

## Racers

Twin-engine racers: two big engines out front, joined by a glowing binder beam and tethered to a small open cockpit. Any alien can drive any racer; the alien's perk adds to the racer's stats (max 10).

| Racer | Strength | Speed | Accel | Handling | Drift charge | Toughness | Colors (first is default) |
|---|---|---|---|---|---|---|---|
| Viper | Top speed | 9 | 6 | 6 | 6 | 5 | Crimson, Electric Purple, Black Chrome, Toxic Lime |
| Solaris | Acceleration; boost kicks in faster | 7 | 9 | 6 | 5 | 5 | Solar Gold, Pearl White, Sunset Orange, Sky Blue |
| Bulldog | Toughness; nudges rivals aside | 6 | 6 | 6 | 5 | 9 | Army Green, Desert Tan, Gunmetal, Hazard Orange |
| Raven | Drifting and handling | 6 | 6 | 8 | 8 | 4 | Midnight Purple, Jet Black, Blood Red, Steel Blue |
| Nebula | Technology; drifting fills boost 20% faster | 6 | 6 | 6 | 6 | 6 | Nebula Teal, Cosmic Blue, Silver, Magenta |

### Engine damage, crashes and rams

- Crashing, scraping walls and being rammed damages your engines (Toughness reduces it). Past half they smoke and you lose a little top speed; near the top they catch fire and you lose more. Max it out and the engine blows: you crash. Engines slowly recover on their own. A flame meter appears under your position when you're damaged.
- Rocks (and on Jupiter, red-ringed pylons) sit along the edges of the course. Hit one fast and you crash for two seconds, then relaunch from a stop. Slow bumps just cost speed.
- Rivals sometimes swerve to ram you when they're alongside.

## Planets

| Planet | Track | Laps | What's special |
|---|---|---|---|
| Earth | Canyon Country | 1 (long) | Sandstone canyons with striped cliffs, six stone arches, mesas and desert scrub, jumps on the mesa switchbacks |
| The Moon | Crater Canyon | 3 | Low gravity: long floaty jumps off the ramps, then grey rock canyons and arches, Earth in a starry sky |
| Mars | Red Canyon | 3 | Three deep red canyons with stone arches, open mesa flats between them, two small moons in the sky |
| Jupiter | Storm Skyway | 3 | A floating hover-deck through canyons of floating storm rock, above Jupiter's cloud bands and Great Red Spot: fall off the edge and you restart where you left it, crosswind stretches push you sideways, heavy gravity makes short hard jumps, lightning below |

Each planet has its own music, which speeds up when the race leader reaches the final lap (or the final stretch on Earth).

## Run it yourself

It's one HTML file with no build step.

```bash
git clone https://github.com/a-clausing/planet-racers.git
cd planet-racers
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works, but offline mode and tilt steering need it served over `https` (GitHub Pages does this).

## Publishing with GitHub Pages

Settings → **Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save. The game goes live at `https://<your-username>.github.io/planet-racers/` within a minute or two.

## Project layout

```
index.html             the whole game: HTML, CSS and JavaScript
manifest.webmanifest   name, icons and full-screen landscape settings for "Add to Home Screen"
sw.js                  service worker for offline play
icons/                 app icons
cards/                 earlier racer card art (not used since the twin-engine rebuild)
```

Inside `index.html`, the main pieces are:

- **`VEH`** and **`ALIENS`**: the five twin-engine racers (shape, stats, colors) and the four alien drivers (look, perk, voice, lines); `buildRacer(key, color, alien)` builds one with its driver
- **`PLANETS`**: one entry per planet: track shape (`cp` control points), size, laps, colors, sky, gravity, zones, canyon stretches, arches and pad spots
- **`buildWorld(key)`**: builds a planet's track, ground, scenery and sky
- **`updMe` / `updAI`**: player and rival physics (drifting, boost, jumps, wall scrapes and crashes, off-course rules)
- **`buildCanyon`, `buildArches`, `buildBeacons`**: canyon walls (and the `WALLS` collision table), stone arches and edge beacons
- **`ITEMS`, `useItem`, `updItems`**: item boxes and weapons, switched off with `ITEMS_ON=false` (kept in the code in case they come back)
- **`SONGS`**: each planet's music, written as notes and played with the Web Audio API
- **Online (`NET`, `netHost`, `netJoin`, `startOnline`, `applyEv`, `applyHit`)**: room codes, lobby, sending racer positions about 15 times a second, and item events. Each phone decides whether its own racer got hit; the host decides for the AI.
- **`SFX`**: sound effects, all generated in code, so there are no audio files

### Adding a planet

Copy an entry in `PLANETS`, give it a new key, and change:

- `cp`: the list of `[x, z]` points the track loops through
- `scale` and `laps`
- the colors in `ground`, `sky` and `fog`
- `canyon` (stretches of the lap, as fractions, that get rock walls), `wall` (height range, gap from the course, wobble), `rock` (cliff layer colors), `arches` and `beacon`
- `grav` (0 means no ramps; lower numbers mean floatier jumps)

Then add a matching entry in `SONGS` and a `.disc.<key>` style for its card on the planet select screen.

## Built with

- [three.js](https://threejs.org/) r128 for the 3D graphics, loaded from cdnjs
- Web Audio API for all music and sound effects
- Google Fonts: Russo One and Chakra Petch
