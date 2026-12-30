# Bloubs

Bloubs are flat-color characters with two eyes, 24 shapes and 18 face settings. Toss them around the playground, paint individual characters, or export transparent PNGs in custom colors.

- [Playground](https://bloubs-playground.vercel.app/playground.html)
- [Asset library](https://bloubs-playground.vercel.app/)
- [GitHub Pages mirror](https://harvyliu.github.io/bloubs/)
- [Release downloads](https://github.com/HarvyLiu/bloubs/releases)

Open `docs/index.html` or `docs/playground.html` in a browser for offline use. The catalog has 432 preset PNGs in `docs/png/`. Use **Colors** in the playground to recolor one character at a time. The catalog also exports custom colors at up to 2048 × 2048.

## Install in Codex

From the root of a local clone, run:

```sh
codex plugin marketplace add .
codex plugin add bloubs@bloubs-local
```

The plugin includes the Bloubs skill. For a standalone install, copy the whole `bloubs/skills/bloubs` directory into your Codex skills directory. Open a new Codex session and try `$bloubs` with a request for a mascot or sticker.
