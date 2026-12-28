# Obsidian TV

A dark, metallic launcher interface for LG webOS, implemented faithfully from
the **"Obsidian TV interface concept"** design. Plain HTML / CSS / JS — no build
step, no framework, no network — so it loads instantly on the TV and sideloads
as a webOS app via Developer Mode.

## Screens

| File | Screen | What it is |
|------|--------|------------|
| `index.html` | **Boot** | A sphere of orbiting points around a soft metallic iris that glances around, then settles. "Welcome Home" speaks in. → Home |
| `home.html` | **Home** | A 3D menu wheel of seven categories. Choosing one dives into its submenu; the backdrop rings morph from circles to soft squares. Up/Down rove, Right/Enter opens, Left/Escape backs out. Drifts on its own until touched. |
| `detail.html` | **Title page** | The same wheel, with a line of detail for the focused choice. *Resume* / *Restart* open the player. |
| `player.html` | **Playback** | A still scene pans behind the controls; a glass Quick-settings panel slides in with picture modes, volume and a spatial-audio meter. |
| `apps.html` | **Apps** | A plain eight-item wheel. |

## Design system

- **Palette** — black `#000`, graphite `#141416`, steel `#6E737A`, silver `#C9CDD3`, chrome `#F4F6F8`
- **Type** — [Michroma](https://fonts.google.com/specimen/Michroma) for titles, [Outfit](https://fonts.google.com/specimen/Outfit) for everything else (self-hosted in `fonts/` for offline use)
- **Focus is the one flashy move** — the focused item grows and a chrome glint sweeps through its letters; everything else recedes, dims and blurs
- **Motion** — focus 350 ms, panels 600 ms, startup loop slow. Everything respects `prefers-reduced-motion`.

## Structure

```
appinfo.json        webOS app manifest (entry = index.html)
index.html          Boot
home.html           Home          detail.html   Title page
apps.html           Apps          player.html   Playback
css/obsidian.css    design tokens, fonts, shared menu-wheel styling
js/wheel.js         the shared 3D menu-wheel component (Home / Title / Apps)
js/boot.js  home.js  detail.js  apps.js  player.js
fonts/              Michroma + Outfit (woff2, SIL Open Font License)
icons/              80px & 130px app icons
```

## Preview on a computer

Open `index.html` in any modern browser (Chromium-based recommended). Everything
is relative-path and offline.

## Install on the TV (Developer Mode — no root required)

1. Enable **Developer Mode** on the TV (LG Developer account + the Developer Mode app).
2. Register the TV and install the [webOS CLI](https://webostv.developer.lge.com/develop/tools/cli-dev-guide):
   ```sh
   ares-setup-device            # add and pair the TV
   ares-package .               # build com.gbemedia.obsidiantv_1.0.0_all.ipk
   ares-install --device <tv> com.gbemedia.obsidiantv_1.0.0_all.ipk
   ```
3. Launch **Obsidian TV** from the apps row. To remove it:
   `ares-install --device <tv> --remove com.gbemedia.obsidiantv`.

Developer Mode runs the launcher as a normal app (open it from the apps row or
pin it to Quick Access). Making it *replace* the system Home and auto-launch on
the Home button needs root (a boot hook) — the Track B route.

## Controls

- **Up / Down**, mouse wheel, or drag — move the selection
- **Right / Enter** — open the focused item · **Left / Escape** — back / Home
- Player: **Space / Enter** play-pause, **Escape** returns Home
