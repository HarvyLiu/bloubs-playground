# Dressing a Bloub

![Seven accessories on twelve different silhouettes](accessories.png)

Start with the bare silhouette. Add one item when requested. Keep the two eyes readable. Never add a mouth or other facial detail unless the user explicitly requests that feature.

## Draw the item

Use a simple silhouette, rounded ends and two or three solid colors. Let a single contrasting detail identify the object, like a bow knot or the center of a flower. Avoid outlines, texture, shadows and gradients. Check the silhouette at sticker size on a light and dark background.

## Find a natural resting place

| Item | Placement |
| --- | --- |
| Bow, Daisy | Center the knot or flower on the outer temple, an ear base or a lobe. Follow the local slope. Let the outer edges extend beyond the body. Use a smaller clip on narrow points. |
| Beanie, Cap | Tuck the band over the forehead. Lower it over a pointed tip and leave more clearance above high eyes. On Kit, keep the ears visible. |
| Party, Crown | Seat the base on a broad section of the upper curve with a slight overlap. Match the tilt of the head. |
| Sprout | Start the stem just inside the upper edge and let the leaves grow out of the silhouette. |

## Implement and check

Use `Bloubs.draw(ctx, { shape: 'Bun', accessory: 'Bow' })` for the ear example. Use `None` for a bare Bloub.

In `assets/bloubs.js` and the standalone playground, use body coordinates centered at (0, 0) with radius 100. Store x, y and angle in radians in `pins` for side clips or `mounts` for top items. Adjust size and seating depth in `accessoryMount`. Use the projected pose in `wear` so pins follow the curved surface and disappear around the far side. Keep hats seated as the head turns. Check the circular base and tapered sides of Wedge at several pitch angles. Transform with the body so a clip stays attached when the head tilts or squashes. Keep the wardrobe icon, canvas bounds and transparent export consistent.

Test every shape with the eyes looking up and toward the item, including the widest expressions. Check that the base touches the body, both eyes stay clear, and tips fit inside the exported PNG. Try dragging a dressed Bloub to the edges of the playground.
