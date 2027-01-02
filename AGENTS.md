# Bloubs release repository

Bloubs ships a Codex plugin, a standalone skill, and a static browser playground and catalog. It uses HTML, CSS, JavaScript and Canvas 2D with no dependencies or build step.

**Bloubs have two eyes and nothing else on their faces.** Never add a mouth, nose, eyebrows, cheeks, or any other facial detail unless the user explicitly asks for that specific feature. Show emotion through eye shape, gaze, blinking, and body movement. A request for a happy, laughing, or more expressive Bloub still means eyes only.

- The plugin manifest is in `bloubs/.codex-plugin/` and the marketplace manifest is in `.agents/plugins/`.
- The skill and source assets are in `bloubs/skills/bloubs/`. Copy the contents of its `assets/` directory into `docs/` for Pages and keep the two copies in sync.
- Open `docs/index.html` and `docs/playground.html` in Chromium. Check the color picker, original colors, transparent PNG export, and narrow layout. Confirm the library has 39 shapes, 16 moods and 624 preset PNGs.
- Open `tests/motion.html` in Chromium to check cone width, box thickness, side profiles, accessory contact, and the 39 × 16 face combinations. Keep `turnPose`, `silhouette` and `wear` in sync between the standalone playground and renderer.
- GitHub Pages uses the `main` branch and `/docs` directory. Keep `docs/.nojekyll`.
- Commit and push only when authorized.
