# Bloubs release repository

Bloubs ships a Codex plugin, a standalone skill, and a static browser playground and catalog. It uses HTML, CSS, JavaScript and Canvas 2D with no dependencies or build step.

- The plugin manifest is in `bloubs/.codex-plugin/` and the marketplace manifest is in `.agents/plugins/`.
- The skill and source assets are in `bloubs/skills/bloubs/`. Copy the contents of its `assets/` directory into `docs/` for Pages and keep the two copies in sync.
- Open `docs/index.html` and `docs/playground.html` in Chromium. Check the color picker, original colors, transparent PNG export, and narrow layout. Confirm the library has 24 shapes, 18 moods and 432 preset PNGs.
- GitHub Pages uses the `main` branch and `/docs` directory. Keep `docs/.nojekyll`.
- Commit and push only when authorized.
