/* Room objects. Sizes come from the canvas attributes; colors come from
   --palette-* through the token resolver passed in by the page. */

function objectGrid(w, h) {
  const cells = new Array(w * h).fill('.');
  const set = (x, y, c) => {
    if (x >= 0 && x < w && y >= 0 && y < h) cells[y * w + x] = c;
  };
  const fill = (x, y, ww, hh, c) => {
    for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) set(x + i, y + j, c);
  };
  return { cells, set, fill, w, h };
}

function objectRender(canvas, token, grid, disabled) {
  const { cells, w, h } = grid;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  const mute = { A: 'S', C: 's', c: 's', Y: 'S', a: 's' };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let key = cells[y * w + x];
      if (key === '.') continue;
      /* Base art uses K for the palette's lowercase k. */
      if (key === 'K') key = 'k';
      if (disabled) key = mute[key] || 's';
      ctx.fillStyle = token('--palette-' + key);
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

/* Cat: 16 × 12, medium object. c / C / A, two-tone edge:
   A on the lit edge, c on the rest. Vertical tail, one forehead mark. */
function catArt(w, h, anim = null, frame = 0) {
  const g = objectGrid(w, h);
  const { set, fill } = g;

  /* Ears: one-pixel tips, widening into the head. */
  set(4, 0, 'A'); set(5, 0, 'c');
  set(10, 0, 'A'); set(11, 0, 'c');
  fill(4, 1, 2, 1, 'A'); set(5, 1, 'c');
  fill(10, 1, 2, 1, 'A'); set(11, 1, 'c');

  /* Rounded head. */
  fill(5, 2, 6, 1, 'A'); set(7, 2, 'c'); set(10, 2, 'c');
  for (let y = 3; y <= 5; y++) {
    fill(4, y, 8, 1, 'c');
    fill(5, y, 6, 1, 'C');
    set(4, y, 'A');
  }
  set(6, 4, 'c'); set(9, 4, 'c');
  set(7, 5, 'c');
  fill(5, 6, 6, 1, 'c'); set(5, 6, 'A');

  /* Body, narrower than the head. */
  fill(6, 7, 7, 1, 'A');
  for (let y = 8; y <= 10; y++) {
    fill(6, y, 7, 1, 'c');
    fill(7, y, 5, 1, 'C');
    set(6, y, 'A');
  }

  /* Two front legs, one-pixel gap between them. */
  fill(6, 11, 2, 1, 'c');
  fill(10, 11, 2, 1, 'c');

  /* Tail: curls up and to the right from the body. */
  set(13, 10, 'A'); set(14, 10, 'c');
  set(13, 9, 'A'); set(14, 9, 'c');
  set(13, 8, 'A'); set(14, 8, 'c');
  set(14, 7, 'A'); set(15, 7, 'c');
  set(14, 6, 'A'); set(15, 6, 'c');

  /* Frames are local pixel swaps, not redraws. */
  if (frame === 1) {
    if (anim === 'breathe') {
      set(15, 6, '.'); set(15, 5, 'c');
      set(14, 6, 'a'); set(14, 5, 'A');
    }
    if (anim === 'sleep') {
      set(6, 4, 'c'); set(9, 4, 'c');
      set(7, 2, 'c');
    }
    if (anim === 'walk') {
      set(6, 11, '.'); set(7, 11, 'c');
      set(10, 11, '.'); set(11, 11, 'c');
    }
    if (anim === 'rub') {
      set(4, 4, 'A'); set(5, 4, 'c');
      set(14, 6, '.'); set(14, 5, 'A');
    }
  }
  return g;
}

/* Lamp: 16 × 13, measured from the wall lamp in memory_house_base.html.
   a / A / Y, two-tone edge: Y on the lit edge, a on the rest. */
function lampArt(w, h, lit = true, frame = 0) {
  const g = objectGrid(w, h);
  const { set, fill } = g;

  /* Wall lamp, 16 × 13, measured from memory_house_base.html:
     stem 2 × 12, shade 16 × 6, bulb 8 × 2. */
  const stem = 's';
  const base = lit ? 'A' : 'a';
  const light = lit ? 'Y' : 'A';
  const shade = 'C';

  fill(7, 0, 2, 12, stem);

  /* Shade: horizontal cone. Off drops A → a and Y → A. */
  fill(1, 12, 14, 1, 'a');
  fill(2, 11, 12, 1, base);
  fill(0, 10, 16, 2, base);
  fill(3, 9, 10, 1, shade);
  fill(4, 10, 8, 2, light);
  set(1, 12, lit ? 'Y' : 'A');
  set(14, 12, 'a');

  /* One-pixel cool rim on the lit side. */
  set(0, 10, lit ? 'Y' : 'A');
  set(15, 10, 'a');
  if (lit && frame === 1) { set(4, 10, 'A'); set(11, 10, 'Y'); set(10, 11, 'A'); }
  return g;
}

function paintObject(canvas, token, kind, state = 'default', anim = null, frame = 0) {
  const w = canvas.width;
  const h = canvas.height;
  let grid;
  if (kind === 'lamp') {
    grid = lampArt(w, h, state !== 'off', anim === 'candle' ? frame : 0);
  } else {
    grid = catArt(w, h, anim, frame);
  }
  objectRender(canvas, token, grid, state === 'locked');
}

/* Item-card tier: a closer drawing, 130 × 90. Static; no interaction or
   motion. One logical cell = one canvas pixel. */
function cardGrid(w, h) {
  return objectGrid(w, h);
}

function catCardArt(w, h) {
  const g = cardGrid(w, h);
  const { fill } = g;

  /* §CARDART · silhouette gate only. One color, no shading, no features.
     Wall, one-row floor line, 11 px floor. */
  fill(0, 0, w, h, 'n');
  fill(0, 78, w, 1, 's');
  fill(0, 79, w, 11, 'k');

  /* Tail: one 90° turn from the hip, 8 → 4 wide. */
  fill(121, 42, 4, 1, 'C');
  fill(120, 43, 5, 1, 'C');
  fill(119, 44, 6, 1, 'C');
  fill(119, 45, 6, 1, 'C');
  fill(118, 46, 7, 1, 'C');
  fill(118, 47, 7, 1, 'C');
  fill(117, 48, 7, 1, 'C');
  fill(117, 49, 7, 1, 'C');
  fill(116, 50, 8, 1, 'C');
  fill(116, 51, 8, 1, 'C');
  fill(115, 52, 8, 1, 'C');
  fill(115, 53, 8, 1, 'C');
  fill(114, 54, 9, 1, 'C');
  fill(114, 55, 8, 1, 'C');
  fill(113, 56, 9, 1, 'C');
  fill(113, 57, 8, 1, 'C');
  fill(112, 58, 9, 1, 'C');
  fill(112, 59, 9, 1, 'C');
  fill(110, 60, 11, 1, 'C');
  fill(110, 61, 11, 1, 'C');
  fill(110, 62, 11, 1, 'C');
  fill(110, 63, 11, 1, 'C');
  fill(110, 64, 11, 1, 'C');
  fill(110, 65, 11, 1, 'C');
  fill(110, 66, 11, 1, 'C');
  fill(110, 67, 11, 1, 'C');
  /* Body: laid low from shoulder to haunch. */
  fill(76, 40, 7, 1, 'C');
  fill(71, 41, 17, 1, 'C');
  fill(66, 42, 27, 1, 'C');
  fill(60, 43, 39, 1, 'C');
  fill(48, 44, 59, 1, 'C');
  fill(45, 45, 65, 1, 'C');
  fill(43, 46, 69, 1, 'C');
  fill(41, 47, 72, 1, 'C');
  fill(40, 48, 73, 1, 'C');
  fill(40, 49, 73, 1, 'C');
  fill(40, 50, 73, 1, 'C');
  fill(40, 51, 73, 1, 'C');
  fill(40, 52, 73, 1, 'C');
  fill(40, 53, 73, 1, 'C');
  fill(40, 54, 73, 1, 'C');
  fill(40, 55, 73, 1, 'C');
  fill(40, 56, 73, 1, 'C');
  fill(40, 57, 73, 1, 'C');
  fill(40, 58, 73, 1, 'C');
  fill(40, 59, 73, 1, 'C');
  fill(40, 60, 73, 1, 'C');
  fill(40, 61, 73, 1, 'C');
  fill(40, 62, 73, 1, 'C');
  fill(40, 63, 73, 1, 'C');
  fill(40, 64, 73, 1, 'C');
  fill(40, 65, 73, 1, 'C');
  fill(40, 66, 73, 1, 'C');
  fill(40, 67, 72, 1, 'C');
  fill(40, 68, 71, 1, 'C');
  fill(40, 69, 70, 1, 'C');
  fill(41, 70, 67, 1, 'C');
  fill(43, 71, 62, 1, 'C');
  fill(45, 72, 57, 1, 'C');
  /* Front and hind paw. */
  fill(50, 73, 17, 1, 'C');
  fill(96, 73, 17, 1, 'C');
  fill(50, 74, 17, 1, 'C');
  fill(96, 74, 17, 1, 'C');
  fill(50, 75, 17, 1, 'C');
  fill(96, 75, 17, 1, 'C');
  fill(52, 76, 15, 1, 'C');
  fill(98, 76, 13, 1, 'C');
  fill(54, 77, 13, 1, 'C');
  fill(100, 77, 10, 1, 'C');
  fill(56, 78, 11, 1, 'C');
  fill(102, 78, 6, 1, 'C');
  /* Head: 32 × 32, chin at (34, 54). */
  fill(28, 22, 13, 1, 'C');
  fill(25, 23, 19, 1, 'C');
  fill(23, 24, 23, 1, 'C');
  fill(21, 25, 27, 1, 'C');
  fill(19, 26, 31, 1, 'C');
  fill(18, 27, 33, 1, 'C');
  fill(18, 28, 33, 1, 'C');
  fill(18, 29, 33, 1, 'C');
  fill(18, 30, 33, 1, 'C');
  fill(18, 31, 33, 1, 'C');
  fill(18, 32, 33, 1, 'C');
  fill(18, 33, 33, 1, 'C');
  fill(18, 34, 33, 1, 'C');
  fill(18, 35, 33, 1, 'C');
  fill(18, 36, 33, 1, 'C');
  fill(18, 37, 33, 1, 'C');
  fill(18, 38, 33, 1, 'C');
  fill(18, 39, 33, 1, 'C');
  fill(18, 40, 33, 1, 'C');
  fill(18, 41, 33, 1, 'C');
  fill(18, 42, 33, 1, 'C');
  fill(19, 43, 32, 1, 'C');
  fill(20, 44, 31, 1, 'C');
  fill(21, 45, 29, 1, 'C');
  fill(22, 46, 28, 1, 'C');
  fill(23, 47, 26, 1, 'C');
  fill(24, 48, 24, 1, 'C');
  fill(26, 49, 21, 1, 'C');
  fill(28, 50, 17, 1, 'C');
  fill(30, 51, 13, 1, 'C');
  fill(31, 52, 11, 1, 'C');
  fill(32, 53, 9, 1, 'C');
  fill(33, 54, 7, 1, 'C');
  /* Ears: left tip (22, 14), right tip (44, 12). */
  fill(44, 12, 2, 1, 'C');
  fill(43, 13, 4, 1, 'C');
  fill(22, 14, 2, 1, 'C');
  fill(42, 14, 6, 1, 'C');
  fill(21, 15, 4, 1, 'C');
  fill(41, 15, 8, 1, 'C');
  fill(20, 16, 6, 1, 'C');
  fill(40, 16, 9, 1, 'C');
  fill(19, 17, 8, 1, 'C');
  fill(40, 17, 10, 1, 'C');
  fill(19, 18, 9, 1, 'C');
  fill(39, 18, 11, 1, 'C');
  fill(18, 19, 10, 1, 'C');
  fill(39, 19, 12, 1, 'C');
  fill(18, 20, 11, 1, 'C');
  fill(39, 20, 12, 1, 'C');
  fill(18, 21, 11, 1, 'C');
  fill(39, 21, 12, 1, 'C');
  fill(18, 22, 12, 1, 'C');
  fill(39, 22, 12, 1, 'C');
  fill(18, 23, 12, 1, 'C');
  fill(39, 23, 12, 1, 'C');
  fill(18, 24, 13, 1, 'C');
  fill(39, 24, 12, 1, 'C');
  fill(39, 25, 11, 1, 'C');
  fill(39, 26, 11, 1, 'C');
  return g;
}

function paintObjectCard(canvas, token, kind) {
  const w = canvas.width;
  const h = canvas.height;
  const grid = catCardArt(w, h);
  objectRender(canvas, token, grid, false);
}

/* Scene-only pieces. No card tier: window, frame, and character never enter
   the item card. Sizes are the room footprints from memory_house_base.html. */
function windowArt(w, h) {
  const g = cardGrid(w, h);
  const { set, fill } = g;

  /* Outer wood frame: 3 px, c base / A lit. */
  fill(0, 0, w, 3, 'c');
  fill(1, 1, w - 2, 1, 'A');
  fill(0, 3, 3, h - 6, 'c');
  fill(1, 4, 2, h - 8, 'C');
  fill(0, 4, 1, h - 8, 'A');
  fill(w - 3, 3, 3, h - 6, 'c');
  fill(w - 2, 4, 2, h - 8, 'C');
  set(w - 3, 4, 'a');

  /* Night glass. */
  fill(4, 4, w - 8, h - 8, 'k');
  fill(4, h - 26, w - 8, 22, 'n');

  /* City inside the lower band, so dark buildings read against n. */
  const buildings = [[6, 5], [14, 9], [24, 7], [33, 11], [42, 8], [52, 10], [61, 6]];
  for (const [x, bh] of buildings) {
    fill(x, h - 4 - bh, 8, bh, 'k');
    for (let yy = h - 2 - bh; yy < h - 5; yy += 4) {
      set(x + 2, yy, 'A');
      set(x + 5, yy, 'A');
    }
  }

  /* Mullions. */
  fill(Math.floor(w / 2) - 1, 4, 2, h - 8, 'C');
  fill(Math.floor(w / 2) - 1, 4, 1, h - 8, 'A');
  fill(4, 40, w - 8, 2, 'C');
  fill(4, 40, w - 8, 1, 'k');

  /* Moon. */
  const mx = 52, my = 12;
  fill(mx, my + 2, 8, 4, 'Y');
  fill(mx + 1, my, 6, 8, 'Y');
  fill(mx + 2, my - 1, 4, 10, 'Y');
  set(mx + 2, my + 2, 'A');
  set(mx + 5, my + 2, 'A');
  set(mx + 2, my + 5, 'A');
  set(mx + 5, my + 5, 'A');

  /* A few stars, not a full-field dither. */
  for (const [x, y] of [[12, 12], [22, 20], [64, 14], [58, 30], [10, 36], [30, 32]]) {
    set(x, y, 'A');
    set(x + 1, y, 'Y');
  }

  /* Sill. */
  fill(0, h - 4, w, 4, 'c');
  fill(1, h - 4, w - 2, 1, 'A');
  fill(1, h - 2, w - 2, 2, 'C');

  return g;
}
function frameArt(w, h) {
  const g = cardGrid(w, h);
  const { set, fill } = g;

  /* Wood frame: c base / A lit, no black outer edge. */
  fill(0, 0, w, h, 'c');
  fill(1, 1, w - 2, h - 2, 'C');
  fill(2, 2, w - 4, h - 4, 'a');
  fill(3, 3, w - 6, h - 6, 'N');
  fill(0, 0, w, 1, 'A');
  fill(0, 1, 1, h - 2, 'A');

  /* Photo mat dither. */
  for (let y = 3; y < h - 3; y++) {
    for (let x = 3; x < w - 3; x++) {
      if ((x + y) % 5 === 0) set(x, y, 'm');
    }
  }

  /* Rabbit photo, 10 × 14, centered. */
  const rows = [
    '..WW..WW..',
    '..WpW.WpW.',
    '..WWW.WWW.',
    '.WWWWWWWW.',
    '.WWKWWKWW.',
    '.WWWWWWWW.',
    '.WWWWPWWW.',
    '..WWWWWW..',
    '..WWWWWW..',
    '...WWWW...',
    '...WW.WW..',
    '..WWW.WWW.',
    '...WW.WW..',
  ];
  const ox = Math.floor((w - 10) / 2);
  const oy = 8;
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch !== '.') set(ox + x, oy + y, ch);
    });
  });

  return g;
}

function characterArt(w, h) {
  const g = cardGrid(w, h);
  const { set, fill } = g;

  /* Shadow. */
  fill(2, h - 3, 6, 1, 'c');
  fill(14, h - 3, 6, 1, 'c');

  /* Legs and shoes. */
  fill(5, 28, 4, 8, 'K');
  fill(12, 28, 4, 8, 'K');
  fill(4, 36, 6, 2, 'K');
  fill(12, 36, 6, 2, 'K');

  /* Arms and hands. */
  fill(0, 18, 4, 8, 'B');
  fill(18, 18, 4, 8, 'B');
  fill(0, 26, 4, 4, 'P');
  fill(18, 26, 4, 4, 'P');
  fill(0, 26, 4, 1, 'p');

  /* Body. */
  fill(3, 16, 16, 12, 'B');
  fill(3, 16, 1, 12, 'b');
  fill(18, 16, 1, 12, 'b');
  fill(3, 26, 16, 2, 'b');
  fill(9, 21, 5, 2, 'b');

  /* Head. */
  fill(5, 6, 12, 10, 'P');
  fill(5, 15, 12, 1, 'p');

  /* Hair and cap. */
  fill(3, 2, 16, 4, 'K');
  fill(3, 6, 2, 3, 'K');
  fill(17, 6, 2, 6, 'K');
  fill(15, 6, 2, 2, 'K');

  /* Eyes and mouth. */
  fill(7, 10, 3, 3, 'K');
  fill(12, 10, 3, 3, 'K');
  set(7, 10, 'W'); set(12, 10, 'W');
  fill(9, 14, 4, 1, 'p');

  return g;
}

function paintScenePiece(canvas, token, kind) {
  const w = canvas.width;
  const h = canvas.height;
  const grid = kind === 'window' ? windowArt(w, h)
    : kind === 'frame' ? frameArt(w, h)
    : characterArt(w, h);
  objectRender(canvas, token, grid, false);
}
