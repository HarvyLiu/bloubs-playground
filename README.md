<div align="center">

# Bloubs Playground

Toss little two-eyed characters around, give them a face, and take one home as a transparent PNG.

**[Open the playground](https://bloubs-playground.vercel.app/playground.html)** · **[Browse all 39 shapes](https://bloubs-playground.vercel.app/)** · **[Download the collection](https://github.com/HarvyLiu/bloubs-playground/releases/latest)**

[![Twelve colorful Bloubs floating above the accessory picker, including Kit in a beanie and Boo with a bow](screenshots/playground.png)](https://bloubs-playground.vercel.app/playground.html)

</div>

## Design guideline

**Bloubs have two eyes and nothing else on their faces.** Never add a mouth, nose, eyebrows, cheeks, or any other facial detail unless the user explicitly asks for that specific feature. Show emotion through eye shape, gaze, blinking, and body movement. A request for a happy, laughing, or more expressive Bloub still means eyes only.

## Give a Bloub some personality

Leave the pointer still for a moment. Each Bloub takes its own pauses, glances at neighbors and occasionally spins. Move the pointer again to catch their attention. The playground starts paused when your device requests reduced motion.

Try adding **Boo** from **Shapes**. Pick **Sleepy** under **Expressions**, then tap Boo. Switch to **Colors**, pick a shade of your own, and tap Boo again. Even ghosts look good in pink.

| To do this | Try this |
| --- | --- |
| Make a Bloub hop | Tap it with **Shapes** selected. |
| Send it flying | Drag and release. Switch from **Float** to **Bounce** to bring gravity into play. |
| Shake up the whole group | Press **Space** or choose **Shake**. |
| Paint a moving target | Choose **Pause** first. You can still drag, recolor, and change faces. |
| Bring back spontaneous reactions | Pick **Expressions → Auto** and tap the character. |
| Restore one character’s color | Pick **Colors → Original** and tap it. |

Look for **House**, **Star** and **Snowflake** at the end of the shape picker. Star has six rounded points. Choose **Nova** for five or **Flare** for four.

## Dress up a Bloub

Choose **Accessories**, pick a piece, and tap a Bloub. Try a sprout on Orbit, a beanie on Kit, or a crown on Loaf. Bow, Daisy, Party, and Cap round out the set. Each character wears one item at a time. Choose **None** and tap to remove it.

Pick an accessory in the asset library to include it in a transparent PNG. In JavaScript, pass `accessory: 'Sprout'` to `Bloubs.draw` or browse `Bloubs.accessories`.

See the [illustrated accessory guide](bloubs/skills/bloubs/references/accessories.md) for placement examples and tips on designing new items.

## Make a sticker

The [asset library](https://bloubs-playground.vercel.app/) previews the same expression across all 39 shapes. Choose a face, color, and size, then click a character to download it. PNGs have transparent backgrounds and come in **256, 512, 1024, or 2048 px** squares.

[![The Bloubs asset library showing all 36 labeled shapes with the Wink expression and export controls](screenshots/catalog.png)](https://bloubs-playground.vercel.app/)

For the whole set, grab the [assets ZIP](https://github.com/HarvyLiu/bloubs-playground/releases/latest/download/bloubs-assets.zip). It includes **624 ready-made PNGs** at 512 × 512, one for each shape and face setting in the original palette. Find them by name, like [Kit winking](docs/png/kit/wink.png) or [Boo feeling curious](docs/png/boo/curious.png).

## Use Bloubs in a project

<details>
<summary><strong>Open the playground offline</strong></summary>

Unzip the assets and open <code>assets/playground.html</code> or <code>assets/index.html</code> in your browser. In a repository clone, both pages live in <code>docs/</code>. Everything runs locally with HTML, CSS, and Canvas 2D.

</details>

<details>
<summary><strong>Draw a Bloub on a web page</strong></summary>

Save [bloubs.js](docs/bloubs.js) beside your HTML file. This draws a pink Boo looking to the right.

```html
<canvas id="mascot" width="256" height="256" aria-label="A curious pink ghost"></canvas>
<script src="./bloubs.js"></script>
<script>
  const canvas = document.querySelector('#mascot');
  Bloubs.draw(canvas.getContext('2d'), {
    shape: 'Boo',
    mood: 'Curious',
    color: '#ffb5df',
    lookX: 12
  });
</script>
```

Try the [turntable](docs/turns.html) to rotate three shapes together. Wedge keeps its circular base through a full turn. Try `pitch: -0.28` to reveal the rim. Tile has rounded box corners and Twin has a shallower clover profile. The renderer uses solid fills throughout.

For a gentle turn, add `yaw: 0.4` and `rest: 0.7` to the options. Yaw turns the body in radians. Rest ranges from 0 to 1 and relaxes the original face angle. Both default to zero, preserving the original sticker poses.

Use `Bloubs.shapes` and `Bloubs.moods` for the full lists of names. See the [catalog source](docs/index.html) for animated previews and transparent exports.

</details>

<details>
<summary><strong>Install the Codex plugin or standalone skill</strong></summary>

The plugin includes the Bloubs skill. From the root of a local clone, run these commands.

```sh
codex plugin marketplace add .
codex plugin add bloubs@bloubs-local
```

For the standalone skill, unzip the [skill download](https://github.com/HarvyLiu/bloubs-playground/releases/latest/download/bloubs-skill.zip) and copy the enclosed `bloubs` folder into `~/.codex/skills/`.

Open a new Codex session and try this prompt.

> $bloubs Add a mint-green Kit to my loading screen. Give it sleepy eyes while it waits and a wink when the page is ready.

[Skill guide](bloubs/skills/bloubs/SKILL.md) · [Plugin ZIP](https://github.com/HarvyLiu/bloubs-playground/releases/latest/download/bloubs-plugin.zip)

</details>
