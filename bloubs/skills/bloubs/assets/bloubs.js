// Bloubs 1.2 — draw in the caller's Canvas 2D coordinate system.
(() => {
  'use strict';

  function roundedBox(width, height, radius) {
    const body = new Path2D();
    body.roundRect(-width / 2, -height / 2, width, height, radius);
    return body;
  }

  function softPolygon(points, inset) {
    const path = new Path2D();
    points.forEach(([x, y], i) => {
      const previous = points[(i + points.length - 1) % points.length];
      const next = points[(i + 1) % points.length];
      const startX = x + (previous[0] - x) * inset;
      const startY = y + (previous[1] - y) * inset;
      if (i === 0) path.moveTo(startX, startY);
      else path.lineTo(startX, startY);
      path.quadraticCurveTo(x, y, x + (next[0] - x) * inset, y + (next[1] - y) * inset);
    });
    path.closePath();
    return path;
  }

  function radialShape(tips, inner, outer, inset) {
    const points = Array.from({length: tips * 2}, (_, i) => {
      const angle = i * Math.PI / tips;
      const radius = i % 2 ? inner : outer;
      return [Math.sin(angle) * radius, -Math.cos(angle) * radius];
    });
    return softPolygon(points, inset);
  }

  // Face position, separation and rotation are shared by both eyes.
  const variants = [
    { name: 'Orbit', color: '#995aff', face: [29, -36, 52, -.46], body: roundedBox(178, 178, 89) },
    { name: 'Loaf', color: '#00cd83', face: [-12, -10, 48, 0], body: roundedBox(202, 139, 69.5) },
    { name: 'Tilt', color: '#ff781c', face: [10, 12, 41, -.07],
      body: new Path2D('M0-79C65-79 79-65 79 0S65 79 0 79S-79 65-79 0S-65-79 0-79Z') },
    { name: 'Wedge', color: '#ff3195', face: [6, -5, 39, .04],
      body: new Path2D('M0-91C17-91 29-73 44-49L80 10C105 51 93 66 59 76C25 86-25 86-59 76C-93 66-105 51-80 10L-44-49C-29-73-17-91 0-91Z') },
    { name: 'Dip', color: '#168dff', face: [-8, 17, 43, -.09],
      body: new Path2D('M-5-97C2-99 9-91 17-83L57-42C72-26 80-8 80 12A80 80 0 0 1-80 12C-80-8-72-26-57-42L-17-87Q-10-96-5-97Z') },
    { name: 'Lump', color: '#ffac08', face: [-9, 13, 42, 0],
      body: new Path2D('M-72-23C-72-71-21-99 14-70Q17-67 21-69C55-81 88-52 78-15Q77-12 81-9C119 21 91 83 42 70Q39 69 36 71C15 88-17 87-37 70Q-40 67-44 68C-99 78-120 6-76-18Q-72-20-72-23Z') },
    { name: 'Comet', color: '#ff394d', face: [8, 6, 46, -.1],
      body: new Path2D('M-81 50V0A81 81 0 0 1 81 0V50Q81 78 53 78H-53Q-81 78-81 50Z') },
    { name: 'Twin', color: '#21c2c0', face: [0, 0, 44, 0],
      body: new Path2D('M0-69A53 53 0 0 1 69 0A53 53 0 0 1 0 69A53 53 0 0 1-69 0A53 53 0 0 1 0-69Z') },
    { name: 'Nova', color: '#ffe334', face: [0, 4, 40, .1], body: radialShape(5, 60, 113, .36) },
    { name: 'Bloom', color: '#ff67d8', face: [0, 0, 44, -.1], body: radialShape(8, 68, 109, .5) },
    { name: 'Hex', color: '#a4ed24', face: [10, -6, 44, .08], body: radialShape(3, 95, 95, .22) },
    { name: 'Gem', color: '#50dcff', face: [0, -4, 41, 0], body: radialShape(2, 109, 109, .25) },
    { name: 'Love', color: '#ff235f', face: [0, -9, 45, -.12],
      body: new Path2D('M-13 77C-45 53-94 9-94-29C-94-76-45-97-10-67Q0-58 10-67C45-97 94-76 94-29C94 9 45 53 13 77Q0 87-13 77Z') },
    { name: 'Bolt', color: '#735aff', face: [0, 0, 39, 0],
      body: softPolygon([[-40,-94],[40,-94],[40,-40],[94,-40],[94,40],[40,40],[40,94],[-40,94],[-40,40],[-94,40],[-94,-40],[-40,-40]], .29) },
    { name: 'Bun', color: '#ff9962', face: [0, 20, 44, .06],
      body: new Path2D('M-68-15Q-63-22-66-32C-87-109-31-121-16-57Q-14-48-6-48H6Q14-48 16-57C31-121 87-109 66-32Q63-22 68-15C105 37 66 86 0 86S-105 37-68-15Z') },
    { name: 'Fin', color: '#12e8b5', face: [-16, 0, 42, -.08],
      body: new Path2D('M43-38C-6-93-99-63-99 0S-6 93 43 38Q51 29 60 37L76 51Q97 69 97 39V-39Q97-69 76-51L60-37Q51-29 43-38Z') },
    { name: 'Kit', color: '#ff8645', face: [-6, 10, 45, -.08],
      body: new Path2D('M-84 10L-78-65Q-76-90-56-76L-30-57Q-24-52-16-54Q0-57 16-54Q24-52 30-57L56-76Q76-90 78-65L84 10C88 62 43 79 0 79S-88 62-84 10Z') },
    { name: 'Boo', color: '#e6e5ff', face: [9, -15, 43, .1],
      body: new Path2D('M-78 64V-9A78 78 0 0 1 78-9V64Q78 96 51 76Q38 65 25 76Q0 98-25 76Q-38 65-51 76Q-78 96-78 64Z') },
    { name: 'Flutter', color: '#bf78ff', face: [0, -2, 40, 0],
      body: new Path2D('M-15-51C-80-114-125-46-81 1C-118 45-65 105-16 60Q0 45 16 60C65 105 118 45 81 1C125-46 80-114 15-51Q0-36-15-51Z') },
    { name: 'Royal', color: '#ffca14', face: [0, 17, 44, 0],
      body: softPolygon([[-68,74],[-99,-81],[-40,-32],[0,-100],[40,-32],[99,-81],[68,74]], .25) },
    { name: 'Pip', color: '#ff425d', face: [-9, 12, 45, .1],
      body: new Path2D('M-10-51C-115-88-96 85-25 85Q0 79 25 85C96 85 115-88 10-51Q0-48-10-51ZM0-59Q1-100 50-98Q49-61 0-59Z') },
    { name: 'Saucer', color: '#46dbff', face: [0, -7, 44, 0],
      body: new Path2D('M-70-15C-56-90 56-90 70-15Q71-9 80-6C114 6 112 26 76 35Q65 38 58 47C37 75-37 75-58 47Q-65 38-76 35C-112 26-114 6-80-6Q-71-9-70-15Z') },
    { name: 'Toast', color: '#ffad74', face: [6, 0, 43, -.12],
      body: new Path2D('M-69 57V-6Q-69-14-78-20C-112-46-79-83 0-83S112-46 78-20Q69-14 69-6V57Q69 80 46 80H-46Q-69 80-69 57Z') },
    { name: 'Flicker', color: '#ff5423', face: [0, 23, 41, .07],
      body: new Path2D('M0 88C-64 88-98 27-64-36Q-57-48-50-34Q-34-3-24-42Q-16-77 8-94Q20-103 21-86C24-40 78-30 78 13C78 55 45 88 0 88Z') }
  ];

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  // Angles mirror across the face. Special expressions share the same eye anchors.
  const poses = {
    Auto:    { width: 24.5, height: 53 },
    Happy:   { width: 23, height: 32, angle: .24, lift: 5 },
    Wink:    { width: 24.5, height: 53 },
    Wow:     { width: 32, height: 37, lift: 4 },
    Curious: { width: 42, height: 45, right: { width: 21, height: 22, lift: 8 } },
    Sleepy:  { width: 38, height: 13, lift: -6 },
    Grumpy:  { width: 20, height: 49, angle: .51 },
    Sad:     { width: 20, height: 46, angle: -.44, lift: -7 },
    Love:    { inset: -2 },
    Starry:  { inset: -2 },
    Shy:     { width: 17, height: 29, lift: -9, inset: 4, angle: -.12 },
    Eager:   { width: 24, height: 51, lift: 7, angle: .14 },
    Dizzy:   { inset: -2 },
    Laugh:   { lift: 3 },
    Focused: { width: 31, height: 21, angle: -.24 },
    Sly:     { width: 30, height: 20, lift: 6, right: { height: 28, angle: -.16, lift: -3 } },
    Shocked: { inset: -2, lift: 5 },
    Dreamy:  { lift: 3 }
  };
  const moods = Object.keys(poses);
  const heart = new Path2D('M0 19C-5 15-20 5-20-6C-20-19-6-22 0-12C6-22 20-19 20-6C20 5 5 15 0 19Z');
  const star = radialShape(5, 13, 23, .2);
  const spiral = new Path2D();
  for (let i = 0; i <= 64; i++) {
    const angle = i * .135;
    const radius = 1 + i * .24;
    spiral.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }

  function drawEye(ctx, mood, side, time = 0, blend = 1) {
    const pair = poses[mood];
    const eye = side > 0 && pair.right ? pair.right : pair;
    const width = eye.width ?? pair.width ?? poses.Auto.width;
    const height = eye.height ?? pair.height ?? poses.Auto.height;
    const lift = eye.lift ?? pair.lift ?? 0;
    const angle = eye.angle ?? pair.angle ?? 0;
    const stretch = mood === 'Eager' ? Math.sin(time * 6) * 3 : 0;
    ctx.translate(-side * (pair.inset ?? 0) * blend, -lift * blend);
    ctx.rotate(side * angle * blend);
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (mood === 'Love' || mood === 'Starry') {
      const pulse = .96 + .07 * Math.cos(time * 7);
      ctx.scale(pulse, pulse);
      if (mood === 'Starry') ctx.rotate(time * 1.6 * side);
      ctx.fill(mood === 'Love' ? heart : star);
      return;
    }
    if (mood === 'Dizzy') {
      ctx.rotate(time * 4 * side);
      ctx.lineWidth = 8.5;
      ctx.stroke(spiral);
      return;
    }
    if (mood === 'Shocked') {
      ctx.arc(0, 0, 14, 0, 2 * Math.PI);
      ctx.lineWidth = 10;
      ctx.stroke();
      return;
    }
    if (mood === 'Laugh') {
      ctx.lineWidth = 15;
      ctx.moveTo(side * 10, -13);
      ctx.lineTo(-side * 10, 0);
      ctx.lineTo(side * 10, 13);
      ctx.stroke();
      return;
    }
    if (mood === 'Happy' || mood === 'Dreamy' || (mood === 'Wink' && side > 0)) {
      const direction = mood === 'Dreamy' ? -1 : 1;
      ctx.lineWidth = 15;
      ctx.moveTo(-12, 6 * direction);
      ctx.quadraticCurveTo(0, -19 * direction, 12, 6 * direction);
      ctx.stroke();
      return;
    }
    const w = poses.Auto.width + (width - poses.Auto.width) * blend;
    const h = poses.Auto.height + (height + stretch - poses.Auto.height) * blend;
    ctx.beginPath();
    const corners = mood === 'Focused' || mood === 'Sly' ? [5, 5, 15, 15] : Math.min(w, h) / 2;
    ctx.roundRect(-w / 2, -h / 2, w, h, corners);
    ctx.fill();
  }

  // Unit semicircles joined by sampled sides for smooth turns at large export sizes.
  const capsule = [];
  for (const sign of [1, -1]) {
    for (let i = 0; i <= 40; i++) {
      const t = i * Math.PI / 40;
      capsule.push([sign * Math.cos(t), sign * Math.sin(t), sign]);
    }
    for (let i = 1; i < 10; i++) capsule.push([-sign, 0, sign * (1 - i / 5)]);
  }

  function drawBlob(ctx, blob, blink = 1) {
    const { variant, x, y, radius, tilt, squash } = blob;
    const r = radius / 100;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(r * (1 + squash), r * (1 - squash));
    ctx.fillStyle = variant.color;
    ctx.fill(variant.body);
    ctx.clip(variant.body);
    const { lookX = 0, lookY = 0 } = blob;
    const [cx, cy, spacing, rotation] = variant.face;
    const { mood, time } = blob;
    const blend = 1;
    const giggle = mood === 'Laugh' ? Math.sin(time * 22) * 4 : 0;
    const sway = mood === 'Dreamy' ? Math.sin(time * 2) * .15 : 0;
    // Rotate a spherical face patch toward the gaze vector without introducing extra roll.
    const orbit = variant.name === 'Orbit';
    const wedge = variant.name === 'Wedge';
    const narrow = variant.name === 'Flutter' || variant.name === 'Flicker';
    const reach = wedge ? .47 : narrow ? .57 : orbit ? .84 : .79;
    const gx = cx + lookX * reach, gy = cy + lookY * reach + giggle;
    const surface = orbit ? 89 : 103;
    const distance = Math.hypot(gx, gy) || 1;
    const ax = gx / distance, ay = gy / distance;
    const turn = Math.min(distance / surface, .68);
    const dx = ax * Math.sin(turn), dy = ay * Math.sin(turn);
    const loss = 1 - Math.cos(turn);
    const xx = 1 - ax * ax * loss, yy = 1 - ay * ay * loss, xy = -ax * ay * loss;
    const roll = rotation + sway;
    const cos = Math.cos(roll), sin = Math.sin(roll);
    const scale = wedge ? .81 : variant.name === 'Tilt' ? .91 : 1;
    const separation = Math.max(spacing, 44 * scale);
    const pigment = ctx.fillStyle;
    const rgb = /^#[0-9a-f]{6}$/i.test(pigment) ? parseInt(pigment.slice(1), 16) : 0xffffff;
    const lightness = .2126 * (rgb >> 16) + .7152 * ((rgb >> 8) & 255) + .0722 * (rgb & 255);
    ctx.fillStyle = lightness < 78 ? '#f7f8fa' : '#000';
    for (const side of [-1, 1]) {
      ctx.save();
      const u = side * cos * separation / 2, v = side * sin * separation / 2;
      const z = Math.sqrt(surface ** 2 - u * u - v * v);
      if (mood === 'Auto' || (mood === 'Wink' && side < 0)) {
        // Project the whole outline so the outside edge bends around the body.
        const cap = (orbit ? 13.7 : 12.25) * scale;
        const stem = 14 * scale;
        ctx.beginPath();
        for (let i = 0; i < capsule.length; i++) {
          const [nx, ny, offset] = capsule[i];
          const ex = nx * cap, ey = (ny * cap + offset * stem) * blink;
          const x = u + ex * cos - ey * sin, y = v + ex * sin + ey * cos;
          const depth = Math.sqrt(surface ** 2 - x * x - y * y);
          ctx.lineTo(xx * x + xy * y + dx * depth, xy * x + yy * y + dy * depth);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.transform(xx - dx * u / z, xy - dy * u / z, xy - dx * v / z, yy - dy * v / z,
          xx * u + xy * v + dx * z, xy * u + yy * v + dy * z);
        ctx.rotate(roll);
        ctx.scale(scale, scale * blink);
        drawEye(ctx, mood, side, time, blend);
      }
      ctx.restore();
    }
    ctx.restore();
  }


  function draw(ctx, {
    shape = 'Orbit', mood = 'Auto', x = ctx.canvas.width / 2, y = ctx.canvas.height / 2,
    radius = Math.min(ctx.canvas.width, ctx.canvas.height) * .44,
    time = 0, tilt = 0, squash = 0, lookX = 0, lookY = 0, blink = 1, color
  } = {}) {
    const original = variants.find(item => item.name === shape);
    if (!original || !moods.includes(mood)) throw new RangeError('Unknown Bloub shape or expression');
    const variant = color ? { ...original, color } : original;
    drawBlob(ctx, {
      variant, mood, x, y, radius, time, tilt,
      squash: clamp(squash, -.05, .05),
      lookX: clamp(lookX, -20, 20), lookY: clamp(lookY, -17, 17)
    }, clamp(blink, .08, 1));
  }

  window.Bloubs = Object.freeze({
    shapes: Object.freeze(variants.map(item => item.name)),
    moods: Object.freeze(moods), draw
  });
})();
