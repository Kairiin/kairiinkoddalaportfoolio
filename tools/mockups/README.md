# Portfolio mockups

Pure HTML/CSS device frames (phone, tablet, laptop, framed print) around the real, unaltered screens, with CSS 3D
perspective and isometric flat-lay layouts. No server or GPU needed.

- **Preview in a browser:** open `css/index.html` (list of scenes) or `css/index.html?scene=olly`.
- **Edit a scene:** `css/scenes.js` (devices, positions, angles, colours).
- **Render PNGs:** `node css/render.mjs [scene ...]` -> `public/img/mockups/<scene>.png` (1920x1200). Needs Playwright.
- `prep.py` cuts the baked-in phone frames off the Ole Valmis screenshots and grabs frames from `filter.mp4` into `screens/`.

- `screens/mta-m-*.png` are 390x844 @3x phone screens of https://avalik.emta.ee/tollimaksukalkulaator/ (intro, filled form with China / board games / 160 EUR + 40 EUR, result). The old desktop MTA screenshots are no longer used by the `mta` scene.
