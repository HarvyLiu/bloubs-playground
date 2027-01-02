---
name: bloubs
description: Create, export, animate, or integrate Bloubs, the user's original flat-color, two-eyed blob characters. Use for Bloub mascots, stickers, reactions, avatars, playgrounds, accessory design and placement, or new variants of the Bloubs family.
---

# Bloubs

Resolve paths relative to this skill. Open [the catalog](assets/index.html) to preview the family and [the playground](assets/playground.html) for tossing, blinking and collision behavior.

## Keep faces eyes-only

**Bloubs have two eyes and nothing else on their faces.** Never add a mouth, nose, eyebrows, cheeks, or any other facial detail unless the user explicitly asks for that specific feature. Show emotion through eye shape, gaze, blinking, and body movement. A request for a happy, laughing, or more expressive Bloub still means eyes only.

## Pick an asset

For a static request, copy the matching transparent 512 × 512 PNG from `assets/png/<shape>/<mood>.png` into the destination. Both names are lowercase, for example `assets/png/kit/wink.png`. Auto gives the resting face. Use the catalog for other sizes or custom body colors. Choose Color to update all previews and download the selected shape in that color. Original colors restores the family palette. In the playground, choose Colors, pick a swatch or edit the custom color, then tap individual blobs. Select Original and tap to restore one. Keep enough contrast for black eyes.

Shapes in picker order are Orbit, Loaf, Tilt, Wedge, Dip, Lump, Comet, Twin, Nova, Bloom, Hex, Gem, Love, Bolt, Bun, Fin, Kit, Boo, Flutter, Royal, Pip, Saucer, Toast, Flicker, Flare, Tile, Drum, Ramp, Egg, Pebble, Bean, Crystal, Shield, Arch, Leaf, Dome, House, Star and Snowflake. Star has six rounded points with one pointing straight up at rest. Apply tilt only as part of a pose. Keep Nova for a five-point star. For a square, clover, heart or sparkle, use Tile, Twin, Love or Flare respectively.

Faces are Auto, Happy, Wink, Wow, Curious, Sleepy, Grumpy, Sad, Shy, Eager, Dizzy, Laugh, Focused, Sly, Shocked and Dreamy.

## Dress a Bloub

Choose one optional accessory from Sprout, Bow, Crown, Beanie, Daisy, Party or Cap. In the playground choose Accessories, then tap a Bloub. None removes the item. For custom PNGs use the catalog's Accessory menu or pass `accessory: 'Bow'` to `Bloubs.draw`. Leave the default position and radius for a square export with headroom. The 624 preset PNGs use None. For custom items or shapes, follow the [illustrated accessory guide](references/accessories.md). Keep accessories optional, flat and compact. Pin bows and flowers to a temple, ear or lobe. Seat hat bands over the contour and root sprouts at the top. Keep both eyes clear through every expression and gaze. Give each new shape a top anchor in `mounts` and a side anchor in `pins`.

## Draw or animate

Copy [bloubs.js](assets/bloubs.js) into the target project. Load it once as a browser script. Use the exact case in `Bloubs.shapes` and `Bloubs.moods`. For example, with a square canvas and a loaded script:

```js
const ctx = canvas.getContext('2d');
Bloubs.draw(ctx, { shape: 'Boo', mood: 'Curious', color: '#ffb5df', lookX: 12 });
```

For animation, clear the canvas and redraw with `time` in seconds each frame. Use [the catalog](assets/index.html) as a working example. The renderer draws a single frame. The caller controls gaze, blink and when to change moods. Auto rests unless the caller supplies reactions. For the full simulation copy the standalone playground.

- Position with x and y in canvas coordinates. Set radius to about 44% of the shorter side, tilt in radians, and optionally override color with a CSS color.
- Ease lookX within ±20 and lookY within ±17. Let the renderer project both eyes around the face. Blink briefly from 1 to 0.08 and back. Keep squash within ±0.05.
- Use `yaw` in radians to turn around the vertical axis. Project the body and eyes together. Round bodies keep their full width during yaw. Use `pitch` in radians for Orbit, Tile and the solids of revolution. Try `yaw: .55, pitch: -.28, rest: 1` on Wedge to show its curved base. Keep ordinary glances within about ±0.5 radians. For a rare spin, ease yaw through a full 2π over about one second. Leave several quiet seconds between spins.
- Ease `rest` from 0 toward 1 to relax the default gaze and roll. Let the eyes lead a turn, then let the body catch up. Hold a gaze for one to four seconds, with brief blinks around 180 ms. Keep independent timing per character. The playground implements this in `updateLook` and `step`. Static draws default to zero yaw and zero rest.
- Choose geometry by shape. Orbit is spherical. Wedge is a rounded cone with a circular base. Dip, Egg, Drum, Dome and Ramp also revolve a vertical profile. Tile is a rounded box. Other shapes use depth computed from their silhouette, with `halfDepth` controlling the thickness. Flare tapers to two rounded tips, Twin has two soft lobes in profile, and Toast is a thin slice with a thicker upper crust. Compare these [three profiles](assets/turns.html#profiles). Compare front and side poses on the [turntable](assets/turns.html). Run the repository's `tests/motion.html` in Chromium after syncing the renderer.
- Respect reduced motion, stop loops when hidden or unmounted, and provide accessible names for meaningful characters.
- For new shapes, extend a project copy of the variants array. Use smooth solid silhouettes near the origin in a roughly 200-unit square. Set face to [center X, center Y, eye separation, roll in radians]. Start with [0, 0, 44, 0]. Keep the capsule eyes dark on bright bodies and light on very dark bodies. Project the entire eye contour for every expression. Use rounded capsules, dots, and soft bends. Keep eyes free of decorative symbols and cutouts. For narrow shapes, tune eyeScale and reach so eyes stay inside the body throughout a turn. Rotate the body separately from the face. Let the far eye narrow naturally as it turns. Reserve strong differences in eye size for expressions such as Curious. Use solid, unshaded colors. Convey depth through the projected volume, foreshortening and occlusion.
- Check both small and large renders, extreme gaze directions, the transparent border and the requested interactions. Return the actual assets or integration with a preview.
