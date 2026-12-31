// Bloubs 1.6 — draw in the caller's Canvas 2D coordinate system.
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
    { name: 'Tilt', color: '#ff781c', face: [10, 12, 41, -.07], eyeScale: .91,
      body: new Path2D('M0-79C65-79 79-65 79 0S65 79 0 79S-79 65-79 0S-65-79 0-79Z') },
    { name: 'Wedge', color: '#ff3195', face: [6, -5, 39, .04], reach: .47, eyeScale: .81,
      body: new Path2D('M0-91C17-91 29-73 44-49L80 10C105 51 93 66 59 76C25 86-25 86-59 76C-93 66-105 51-80 10L-44-49C-29-73-17-91 0-91Z') },
    { name: 'Dip', color: '#168dff', face: [-8, 17, 43, -.09],
      body: new Path2D('M-5-97C2-99 9-91 17-83L57-42C72-26 80-8 80 12A80 80 0 0 1-80 12C-80-8-72-26-57-42L-17-87Q-10-96-5-97Z') },
    { name: 'Lump', color: '#ffac08', face: [-9, 13, 42, 0],
      body: new Path2D('M-72-23C-72-71-21-99 14-70Q17-67 21-69C55-81 88-52 78-15Q77-12 81-9C119 21 91 83 42 70Q39 69 36 71C15 88-17 87-37 70Q-40 67-44 68C-99 78-120 6-76-18Q-72-20-72-23Z') },
    { name: 'Comet', color: '#ff394d', face: [16, -12, 46, -.24],
      body: new Path2D('M-82 3C-82-47-47-85 0-85S82-47 82 3C82 74 75 79 0 79S-82 74-82 3Z') },
    { name: 'Twin', color: '#21c2c0', face: [-12, 8, 45, .16],
      body: new Path2D('M-7-73Q0-69 7-73C65-98 105-41 84 1C104 48 55 97 8 75Q0 71-8 75C-61 96-103 49-84 1C-103-48-58-96-7-73Z') },
    { name: 'Nova', color: '#ffe334', face: [-9, 7, 42, .14], eyeScale: .89,
      body: new Path2D('M0-100C20-100 29-58 40-52C52-45 97-52 101-31C106-11 69 5 65 19C61 32 81 71 62 83C44 95 17 65 0 65S-44 95-62 83C-81 71-61 32-65 19C-69 5-106-11-101-31C-97-52-52-45-40-52C-29-58-20-100 0-100Z') },
    { name: 'Bloom', color: '#ff67d8', face: [14, -9, 45, -.2],
      body: new Path2D('M0-74C30-103 77-79 75-42C111-26 110 25 75 42C76 80 29 103 0 74C-29 103-76 80-75 42C-110 25-111-26-75-42C-77-79-30-103 0-74Z') },
    { name: 'Hex', color: '#a4ed24', face: [-14, 12, 44, -.18], body: radialShape(3, 99, 99, .34) },
    { name: 'Gem', color: '#50dcff', face: [9, -9, 42, .19], eyeScale: .92, body: radialShape(2, 111, 111, .36) },
    { name: 'Love', color: '#ff235f', face: [8, -11, 45, -.17],
      body: new Path2D('M0 87C-21 87-96 24-96-29C-96-78-46-98-9-70Q0-63 9-70C46-98 96-78 96-29C96 24 21 87 0 87Z') },
    { name: 'Bolt', color: '#735aff', face: [-6, -4, 41, .12], eyeScale: .87, reach: .52,
      body: new Path2D('M0-97Q43-97 43-58Q43-43 58-43C111-43 111 43 58 43Q43 43 43 58C43 111-43 111-43 58Q-43 43-58 43C-111 43-111-43-58-43Q-43-43-43-58Q-43-97 0-97Z') },
    { name: 'Bun', color: '#ff9962', face: [8, 17, 44, -.13],
      body: new Path2D('M-71-10C-52-33-93-87-53-97C-20-105-22-48-6-48H6C22-48 20-105 53-97C93-87 52-33 71-10C113 42 64 87 0 87S-113 42-71-10Z') },
    { name: 'Fin', color: '#12e8b5', face: [-23, -6, 43, -.14], eyeScale: .94,
      body: new Path2D('M-102 0C-102-62-20-93 35-47C56-29 69-62 88-53C106-44 106 44 88 53C69 62 56 29 35 47C-20 93-102 62-102 0Z') },
    { name: 'Kit', color: '#ff8645', face: [12, 8, 46, -.16],
      body: new Path2D('M-86 5C-86-94-76-97-36-65C-22-54-16-59 0-59S22-54 36-65C76-97 86-94 86 5C86 59 51 81 0 81S-86 59-86 5Z') },
    { name: 'Boo', color: '#e6e5ff', face: [14, -16, 44, -.2],
      body: new Path2D('M-80 46C-80-17-76-88 0-88S80-17 80 46C80 83 69 91 48 79C23 65 25 90 0 90S-23 65-48 79C-69 91-80 83-80 46Z') },
    { name: 'Flutter', color: '#bf78ff', face: [5, 1, 43, -.12], reach: .54, eyeScale: .9,
      body: new Path2D('M-16-53C-76-109-119-54-87-5Q-82 2-87 10C-111 56-57 102-14 61Q0 48 14 61C57 102 111 56 87 10Q82 2 87-5C119-54 76-109 16-53Q0-38-16-53Z') },
    { name: 'Royal', color: '#ffca14', face: [-11, 16, 44, .16],
      body: new Path2D('M-74 52C-99-48-104-89-59-55Q-41-41-32-56C-7-103 7-103 32-56Q41-41 59-55C104-89 99-48 74 52C69 73 47 79 0 79S-69 73-74 52Z') },
    { name: 'Pip', color: '#ff425d', face: [-12, 15, 44, .16],
      body: new Path2D('M0-54C-21-54-37-68-65-48C-114-13-68 96-21 86Q0 81 21 86C68 96 114-13 65-48C37-68 21-54 0-54ZM2-61C-1-86 20-103 53-99C53-76 32-58 2-61Z') },
    { name: 'Saucer', color: '#46dbff', face: [13, -9, 43, -.08], eyeScale: .92,
      body: new Path2D('M-72-18C-49-91 49-91 72-18C76-5 104-6 104 15C104 33 73 32 60 47C34 77-34 77-60 47C-73 32-104 33-104 15C-104-6-76-5-72-18Z') },
    { name: 'Toast', color: '#ffad74', face: [-11, -10, 44, .19],
      body: new Path2D('M-73 37C-73 10-70 1-83-16C-114-57-65-84 0-84S114-57 83-16C70 1 73 10 73 37C73 77 67 82 0 82S-73 77-73 37Z') },
    { name: 'Flicker', color: '#ff5423', face: [6, 21, 42, -.12], reach: .5, eyeScale: .91,
      body: new Path2D('M0 91C-65 91-95 29-69-26C-55-56-47-10-34-27C-23-42-24-70 3-91C28-110 15-73 42-48C105 10 79 91 0 91Z') },
    { name: 'Flare', color: '#ff710e', face: [-6, 8, 40, -.12], eyeScale: .86, reach: .46,
      body: new Path2D('M0-100C22-100 35-62 42-42C62-35 100-22 100 0S62 35 42 42C35 62 22 100 0 100S-35 62-42 42C-62 35-100 22-100 0S-62-35-42-42C-35-62-22-100 0-100Z') },
    { name: 'Tile', color: '#995aff', face: [-17, 17, 40, -.09], eyeScale: .88,
      body: roundedBox(156, 149, 24) },
    { name: 'Drum', color: '#168dff', face: [-13, -7, 44, .06], eyeScale: .95,
      body: new Path2D('M-74-63C-74-95 74-95 74-63V63C74 95-74 95-74 63Z') },
    { name: 'Ramp', color: '#ff8645', face: [12, 11, 43, -.09], eyeScale: .92,
      body: new Path2D('M-86 48L-54-61Q-48-81-26-81H26Q48-81 54-61L86 48Q95 78 64 78H-64Q-95 78-86 48Z') },
    { name: 'Egg', color: '#ffe7ad', face: [15, -9, 43, -.19], eyeScale: .96,
      body: new Path2D('M0-100C42-100 79-34 79 14C79 63 46 95 0 95S-79 63-79 14C-79-34-42-100 0-100Z') },
    { name: 'Pebble', color: '#a97efe', face: [-11, 7, 45, .17],
      body: new Path2D('M-93 1C-93-46-48-74 1-79C63-85 96-57 96-8C96 41 40 82-19 82C-70 82-93 45-93 1Z') },
    { name: 'Bean', color: '#00c972', face: [-10, -16, 44, -.18], eyeScale: .92, reach: .57,
      body: new Path2D('M-98 16C-98-35-56-83 9-83C67-83 100-39 100 13C100 58 73 80 43 80C11 80 10 48-19 48C-47 48-48 68-70 65C-88 62-98 42-98 16Z') },
    { name: 'Crystal', color: '#67d7ff', face: [7, -10, 41, .1], eyeScale: .88,
      body: softPolygon([[0,-106],[68,-52],[68,52],[0,106],[-68,52],[-68,-52]], .21) },
    { name: 'Shield', color: '#ff426c', face: [-9, -15, 44, -.06], eyeScale: .96,
      body: new Path2D('M-84-50Q-84-67-67-72Q0-92 67-72Q84-67 84-50C84 15 65 59 15 88Q0 97-15 88C-65 59-84 15-84-50Z') },
    { name: 'Arch', color: '#ffb132', face: [12, 12, 43, -.14], eyeScale: .94,
      body: new Path2D('M-69 68V-24A69 69 0 0 1 69-24V68Q69 92 45 92H-45Q-69 92-69 68Z') },
    { name: 'Leaf', color: '#05bba8', face: [-7, 7, 42, .18], eyeScale: .91, reach: .53,
      body: new Path2D('M-82 65C-87-36-41-87 65-82Q82-81 82-65C87 36 41 87-65 82Q-82 81-82 65Z') },
    { name: 'Dome', color: '#f771bf', face: [-13, 13, 45, .09], eyeScale: .93,
      body: new Path2D('M-100 39C-96-25-60-71 0-71S96-25 100 39Q102 64 76 64H-76Q-102 64-100 39Z') }
  ];

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  // Eye dimensions are in body coordinates. Positive angles lean the tops apart.
  const poses = {
    Auto:    {},
    Happy:   { width: 20, height: 44, angle: -.49, lift: 6, inset: -1 },
    Wink:    { right: { width: 37, height: 14, angle: -.12, lift: 2, bend: 3 } },
    Wow:     { width: 36, height: 37, lift: 3 },
    Curious: { width: 42, height: 45, right: { width: 21, height: 22, lift: 8 } },
    Sleepy:  { width: 37, height: 13, lift: -6, bend: -1 },
    Grumpy:  { width: 20, height: 49, angle: .51 },
    Sad:     { width: 21, height: 36, angle: -.29, lift: -10, inset: 3 },
    Shy:     { width: 18, height: 26, lift: -11, inset: 5, angle: .1 },
    Eager:   { width: 22, height: 56, lift: 6, angle: .12 },
    Dizzy:   { width: 23, height: 43, angle: .62, right: { angle: -.62 } },
    Laugh:   { width: 35, height: 17, bend: 11, lift: 6, angle: .12 },
    Focused: { width: 34, height: 18, angle: -.32, inset: 1 },
    Sly:     { width: 32, height: 15, lift: 6, right: { width: 23, height: 42, angle: -.18, lift: -2 } },
    Shocked: { width: 34, height: 49, lift: 4, inset: -2 },
    Dreamy:  { width: 33, height: 15, bend: -8, lift: 2, angle: -.15 }
  };
  const moods = Object.keys(poses);

  // Sample rounded caps and straight sides so even a long blink can wrap around the face.
  const capsule = [];
  for (const sign of [1, -1]) {
    for (let i = 0; i <= 40; i++) {
      const t = i * Math.PI / 40;
      capsule.push([sign * Math.cos(t), sign * Math.sin(t), sign]);
    }
    for (let i = 1; i < 10; i++) capsule.push([-sign, 0, sign * (1 - i / 5)]);
  }

  function drawEye(ctx, mood, side, time = 0, blend = 1, project, orbit = false) {
    const pair = poses[mood];
    const eye = side > 0 && pair.right ? pair.right : pair;
    const base = orbit ? 27.4 : 24.5;
    const width = eye.width ?? base;
    const height = (eye.height ?? base + 28) + (mood === 'Eager' ? Math.sin(time * 6) * 3 : 0);
    const wobble = mood === 'Dizzy' ? Math.cos(time * 5) : 0;
    const angle = side * (eye.angle ?? 0) + wobble * .42;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const lift = (eye.lift ?? 0) + side * wobble * 10;
    const horizontal = width > height;
    const cap = Math.min(width, height) / 2;
    const stem = Math.abs(height - width) / 2;
    ctx.beginPath();
    for (let i = 0; i < capsule.length; i++) {
      const [nx, ny, sign] = capsule[i];
      let x = nx * cap, y = ny * cap + sign * stem;
      if (horizontal) {
        x = -y;
        y = nx * cap + (eye.bend ?? 0) * ((2 * x / width) ** 2 - .4);
      }
      const px = (x * cos - y * sin - side * (pair.inset ?? 0)) * blend + nx * base / 2 * (1 - blend);
      const py = (x * sin + y * cos - lift) * blend + (ny * base / 2 + sign * 14) * (1 - blend);
      if (project) project(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Coordinates follow each silhouette's upper edge in its own 200-unit space.
  const mounts = {
    Orbit: [-36,-80,-.41], Loaf: [19,-68,.07], Tilt: [-26,-76,-.17],
    Wedge: [0,-84,-.08], Dip: [-4,-88,-.17], Lump: [-27,-80,-.14],
    Comet: [-21,-81,-.24], Twin: [29,-77,.14], Nova: [0,-91,.04],
    Bloom: [-32,-84,-.1], Hex: [14,-88,.19], Gem: [0,-88,0],
    Love: [-42,-80,-.21], Bolt: [0,-92,0], Bun: [-48,-92,-.24,.78],
    Fin: [-18,-66,.06,.89], Kit: [0,-58,0,.88], Boo: [-23,-82,-.29],
    Flutter: [-54,-71,-.26,.86], Royal: [0,-83,.02,.84], Pip: [-38,-57,-.28,.82],
    Saucer: [-20,-67,-.24], Toast: [25,-81,.11], Flicker: [10,-88,.12,.84],
    Flare: [0,-94,0], Tile: [21,-74,.04], Drum: [9,-86,.07],
    Ramp: [-9,-80,-.06], Egg: [-14,-96,-.3], Pebble: [24,-79,.04],
    Bean: [-24,-77,-.32], Crystal: [0,-96,0], Shield: [16,-80,.1],
    Arch: [-18,-89,-.27], Leaf: [42,-80,-.09], Dome: [16,-69,.16]
  };

  const accessories = ['None', 'Sprout', 'Bow', 'Crown', 'Beanie', 'Daisy', 'Party', 'Cap'];
  function drawAccessory(ctx, item) {
    function fill(color, path) {
      ctx.fillStyle = color;
      ctx.fill(new Path2D(path));
    }
    function oval(color, x, y, rx, ry = rx, angle = 0) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    function band(color, x, y, w, h) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, h / 2);
      ctx.fill();
    }
    switch (item) {
      case 'Sprout':
        fill('#56dc74', 'M-3 4Q-5-14 1-31L7-30Q2-16 4 4Z');
        fill('#42cd64', 'M2-18C-19-11-38-24-39-44C-18-47 2-39 2-18Z');
        fill('#b7f447', 'M0-23C-1-44 14-54 37-54C37-31 20-21 0-23Z');
        break;
      case 'Bow':
        fill('#ff3264', 'M0-5C-34-36-44-33-44-7C-44 20-35 22 0-2C35 22 44 20 44-7C44-33 34-36 0-5Z');
        oval('#ff98b8', 0, -4, 12);
        break;
      case 'Crown':
        fill('#ffcf35', 'M-31 5L-40-34Q-41-41-35-36L-17-22L-4-46Q0-52 4-46L17-22L35-36Q41-41 40-34L31 5Z');
        band('#ff922b', -34, -3, 68, 11);
        oval('#ff506f', 0, -18, 6);
        break;
      case 'Beanie':
        oval('#fff2da', 0, -47, 13);
        fill('#ee4c26','M-42-3C-42-62 42-62 42-3Z');
        band('#ff8852', -47, -12, 94, 21);
        band('#fff2da', 14, -6, 19, 9);
        break;
      case 'Daisy':
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          oval('#fffaf2', Math.cos(a)*18, -20 + Math.sin(a)*18, 14, 10, a);
        }
        oval('#ffb713', 0, -20, 13);
        break;
      case 'Party':
        fill('#965aff','M-33 3L0-61L33 3Q0 12-33 3Z');
        fill('#ff99d2','M-19-24L12-38L19-24L-29-5ZM-2 7L27-9L33 3Q18 8-2 7Z');
        oval('#ffe03d', 0, -58, 10);
        break;
      case 'Cap':
        oval('#6caeff', 0, -39, 7);
        fill('#1668f9','M-44 4C-44-56 42-56 42 4Z');
        fill('#4699ff','M-3-40Q29-33 23 2H42C42-24 22-41-3-40Z');
        band('#80c6ff', -45, -4, 105, 12);
        break;
    }
  }

  // Clip centers sit on a temple, ear or lobe. Angles follow the local edge.
  const pins = {
    Orbit: [-67,-47,-0.55], Loaf: [74,-42,0.47], Tilt: [-60,-46,-.53],
    Wedge: [-48,-49,-0.57], Dip: [56,-47,0.57], Lump: [-68,-51,-0.5],
    Comet: [-65,-52,-0.55], Twin: [62,-47,.51], Nova: [-79,-36,-0.27],
    Bloom: [-65,-49,-0.5], Hex: [61,-43,.5], Gem: [-60,-51,-0.62],
    Love: [-70,-54,-0.46], Bolt: [40,-58,0.47], Bun: [-43,-51,-.4],
    Fin: [64,-27,0.4], Kit: [-61,-52,-0.4], Boo: [-64,-59,-0.54],
    Flutter: [-64,-44,-0.53], Royal: [61,-43,0.42], Pip: [61,-40,0.44],
    Saucer: [-66,-42,-0.55], Toast: [68,-49,0.48], Flicker: [49,-42,0.45],
    Flare: [59,-42,.52], Tile: [64,-46,.49], Drum: [66,-49,0.5],
    Ramp: [-58,-43,-0.52], Egg: [-59,-57,-0.56], Pebble: [65,-47,0.5],
    Bean: [69,-45,0.47], Crystal: [41,-74,0.6], Shield: [66,-58,0.47],
    Arch: [-61,-42,-.53], Leaf: [54,-46,0.54], Dome: [64,-36,0.5]
  };

  function accessoryMount(shape, item) {
    if (item === 'Bow' || item === 'Daisy') {
      const small = ['Crystal', 'Gem', 'Nova', 'Wedge', 'Flare'].includes(shape);
      return [...pins[shape], (item === 'Bow' ? .73 : .82) * (small ? .84 : 1)];
    }
    const [x, y, angle, size = 1] = mounts[shape];
    if (item === 'Beanie' || item === 'Cap') {
      const depth = { Orbit: 9, Loaf: 1, Fin: 1, Kit: 2, Pip: 8, Saucer: 3, Bean: 8, Shield: 6,
        Wedge: 19, Nova: 20, Gem: 19, Dip: 19, Crystal: 20, Flare: 21, Royal: 17, Flicker: 17 }[shape] ?? 11;
      return [x, y + depth, angle, size * (depth < 5 ? 1.08 : 1.28)];
    }
    if (item === 'Sprout') return [x, y, angle, size];
    return [x, y + (shape === 'Loaf' || shape === 'Fin' ? 1 : 5), angle, size];
  }

  function wear(ctx, shape, item) {
    const [x, y, angle, size] = accessoryMount(shape, item);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(size, size);
    if (item === 'Bow') ctx.translate(0, 4);
    if (item === 'Daisy') ctx.translate(0, 20);
    drawAccessory(ctx, item);
    ctx.restore();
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
    if (blob.accessory && blob.accessory !== 'None') wear(ctx, variant.name, blob.accessory);
    ctx.clip(variant.body);
    const { lookX = 0, lookY = 0 } = blob;
    const [cx, cy, spacing, rotation] = variant.face;
    const { mood, time } = blob;
    const blend = 1;
    const giggle = mood === 'Laugh' ? Math.sin(time * 22) * 4 : 0;
    const sway = mood === 'Dreamy' ? Math.sin(time * 2) * .15 : 0;
    // Rotate a spherical face patch toward the gaze vector without introducing extra roll.
    const orbit = variant.name === 'Orbit';
    const reach = variant.reach ?? (orbit ? .84 : .79);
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
    const scale = variant.eyeScale ?? 1;
    const separation = Math.max(spacing, 44 * scale);
    const pigment = ctx.fillStyle;
    const rgb = /^#[0-9a-f]{6}$/i.test(pigment) ? parseInt(pigment.slice(1), 16) : 0xffffff;
    const lightness = .2126 * (rgb >> 16) + .7152 * ((rgb >> 8) & 255) + .0722 * (rgb & 255);
    ctx.fillStyle = lightness < 78 ? '#f7f8fa' : '#000';
    for (const side of [-1, 1]) {
      const anchor = side * separation / 2;
      drawEye(ctx, mood, side, time, blend, (ex, ey) => {
        const u = anchor + ex * scale, v = ey * scale * blink;
        const x = u * cos - v * sin, y = u * sin + v * cos;
        const depth = Math.sqrt(surface ** 2 - x * x - y * y);
        ctx.lineTo(xx * x + xy * y + dx * depth, xy * x + yy * y + dy * depth);
      }, orbit);
    }
    ctx.restore();
  }


  function draw(ctx, {
    shape = 'Orbit', mood = 'Auto', accessory = 'None',
    x = ctx.canvas.width / 2, y = ctx.canvas.height * (accessory === 'None' ? .5 : .59),
    radius = Math.min(ctx.canvas.width, ctx.canvas.height) * (accessory === 'None' ? .44 : .335),
    time = 0, tilt = 0, squash = 0, lookX = 0, lookY = 0, blink = 1, color
  } = {}) {
    if (!accessories.includes(accessory)) throw new RangeError('Unknown accessory');
    const original = variants.find(item => item.name === shape);
    if (!original || !moods.includes(mood)) throw new RangeError('Unknown Bloub shape or expression');
    const variant = color ? { ...original, color } : original;
    drawBlob(ctx, {
      variant, mood, accessory, x, y, radius, time, tilt,
      squash: clamp(squash, -.05, .05),
      lookX: clamp(lookX, -20, 20), lookY: clamp(lookY, -17, 17)
    }, clamp(blink, .08, 1));
  }

  window.Bloubs = Object.freeze({
    shapes: Object.freeze(variants.map(item => item.name)),
    moods: Object.freeze(moods), accessories: Object.freeze(accessories), draw
  });
})();
