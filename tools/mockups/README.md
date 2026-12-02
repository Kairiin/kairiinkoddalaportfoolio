# Portfolio mockups

Pure HTML/CSS device frames (phone, tablet, laptop, framed print) around the real, unaltered screens, with CSS 3D
perspective and isometric flat-lay layouts. No server or GPU needed.

- **Preview in a browser:** open `css/index.html` (list of scenes) or `css/index.html?scene=olly`.
- **Edit a scene:** `css/scenes.js` (devices, positions, angles, colours).
- **Render PNGs:** `node css/render.mjs [scene ...]` -> `public/img/mockups/<scene>.png` (1920x1200). Needs Playwright.
- `prep.py` cuts the baked-in phone frames off the Ole Valmis screenshots and grabs frames from `filter.mp4` into `screens/`.
