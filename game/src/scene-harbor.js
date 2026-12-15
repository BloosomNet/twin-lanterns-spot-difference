// Scene 1 — Harbor Dawn. Easy warm-up: big colour changes, one missing flag,
// one tail that droops. `alt(id)` is true only on the right-hand picture.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, cloud, bird,
  lantern, windowPane, cat, signBoard, star,
} from './drawing-helpers.js';

export const harborDifferences = [
  { id: 'sun-cloud', x: 500, y: 78, r: 40, label: 'A cloud crosses the sun' },
  { id: 'bird', x: 215, y: 95, r: 30, label: 'One gull has flown off' },
  { id: 'lighthouse-stripe', x: 72, y: 238, r: 34, label: 'The lighthouse stripe changed colour' },
  { id: 'window', x: 255, y: 275, r: 30, label: 'A harbour window went dark' },
  { id: 'sail', x: 298, y: 315, r: 42, label: 'The big sail turned coral' },
  { id: 'flag', x: 338, y: 252, r: 28, label: 'The boat flag is missing' },
  { id: 'lantern', x: 455, y: 226, r: 30, label: 'One dock lantern turned violet' },
  { id: 'cat-tail', x: 198, y: 316, r: 32, label: "The dock cat's tail droops" },
  { id: 'crate-mark', x: 122, y: 318, r: 30, label: 'The crate star became a moon' },
  { id: 'buoy', x: 90, y: 408, r: 30, label: 'The buoy turned yellow' },
];

function harbourHouse(ctx, x, w, h, wall, roof) {
  rect(ctx, x, 332 - h, w, h, wall);
  poly(ctx, [[x - 7, 332 - h], [x + w + 7, 332 - h], [x + w / 2, 332 - h - 34]], roof);
  rect(ctx, x + w / 2 - 11, 332 - 42, 22, 42, '#6d4c41');
  circle(ctx, x + w / 2 + 6, 332 - 21, 2.6, '#ffd54f');
}

export function paintHarbor(ctx, alt) {
  skyGradient(ctx, [[0, '#8ec9e8'], [0.45, '#f7d9a8'], [0.72, '#f9b98a'], [1, '#f6a97e']]);
  // Sun with a soft halo; on the right a cloud drifts across it.
  circle(ctx, 500, 78, 52, 'rgba(255,214,120,0.35)');
  circle(ctx, 500, 78, 34, '#ffd873');
  circle(ctx, 488, 66, 10, 'rgba(255,255,255,0.5)');
  cloud(ctx, 128, 62, 1, 'rgba(255,251,240,0.92)');
  cloud(ctx, 332, 44, 0.75, 'rgba(255,251,240,0.85)');
  if (alt('sun-cloud')) cloud(ctx, 500, 84, 0.9, 'rgba(255,248,235,0.96)');
  bird(ctx, 178, 112, 1, '#546e7a');
  if (!alt('bird')) bird(ctx, 215, 95, 1.1, '#455a64');
  bird(ctx, 258, 118, 0.85, '#546e7a');
  bird(ctx, 408, 92, 0.9, '#546e7a');

  // Distant headland.
  poly(ctx, [[0, 300], [120, 252], [250, 292], [380, 262], [620, 306], [620, 340], [0, 340]], '#7fa8a0');

  // Lighthouse on its rock.
  poly(ctx, [[28, 340], [118, 340], [98, 306], [48, 306]], '#8d8fa3');
  rect(ctx, 52, 176, 40, 138, '#fdf6ec');
  rect(ctx, 52, 196, 40, 24, '#e2574c');
  rect(ctx, 52, 226, 40, 24, alt('lighthouse-stripe') ? '#1f9e9a' : '#e2574c');
  rect(ctx, 52, 256, 40, 24, '#e2574c');
  rect(ctx, 46, 164, 52, 14, '#37474f');
  rect(ctx, 58, 140, 28, 26, '#ffd873');
  line(ctx, 72, 140, 72, 166, '#37474f', 3);
  poly(ctx, [[50, 140], [94, 140], [72, 118]], '#c94f43');
  circle(ctx, 72, 114, 5, '#37474f');

  // Row of harbour houses.
  harbourHouse(ctx, 150, 86, 92, '#f6e3c5', '#b85c48');
  harbourHouse(ctx, 244, 78, 108, '#f9d5c0', '#8e5ea2');
  harbourHouse(ctx, 330, 92, 86, '#e8f0d8', '#4e7d8a');
  harbourHouse(ctx, 430, 80, 102, '#fdeec9', '#c96f4a');
  harbourHouse(ctx, 518, 84, 90, '#f3d9e2', '#6a7ba2');
  windowPane(ctx, 168, 262, 20, 24, true);
  windowPane(ctx, 198, 262, 20, 24, false);
  windowPane(ctx, 245, 263, 20, 24, !alt('window'));
  windowPane(ctx, 288, 263, 20, 24, true);
  windowPane(ctx, 348, 268, 20, 24, false);
  windowPane(ctx, 384, 268, 20, 24, true);
  windowPane(ctx, 448, 258, 20, 24, true);
  windowPane(ctx, 536, 264, 20, 24, true);
  windowPane(ctx, 568, 264, 20, 24, false);
  signBoard(ctx, 352, 300, 64, 24, '#4e7d8a', 'FISH');
  signBoard(ctx, 446, 292, 56, 22, '#b85c48', 'TEA');

  // Lantern string over the dock.
  line(ctx, 140, 214, 610, 206, 'rgba(70,50,40,0.6)', 2);
  const lanternXs = [175, 245, 315, 385, 455, 525, 585];
  lanternXs.forEach((x, i) => {
    const y = 224 - Math.sin((i / (lanternXs.length - 1)) * Math.PI) * 6;
    line(ctx, x, y - 22, x, y - 15, 'rgba(70,50,40,0.6)', 2);
    const colour = x === 455 && alt('lantern') ? '#9b6dd6' : (i % 2 ? '#ffb74d' : '#ff8a65');
    lantern(ctx, x, y, colour);
  });

  // Water with dawn sparkles.
  const water = ctx.createLinearGradient(0, 332, 0, 460);
  water.addColorStop(0, '#5fb3b0');
  water.addColorStop(1, '#2e7d8c');
  ctx.fillStyle = water;
  ctx.fillRect(0, 332, 620, 128);
  ctx.strokeStyle = 'rgba(255,236,190,0.55)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  const sparkles = [[60, 366, 34], [150, 392, 44], [240, 356, 30], [420, 372, 48], [520, 352, 36], [330, 424, 52], [90, 438, 40], [560, 424, 44], [450, 442, 34]];
  for (const [x, y, w] of sparkles) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }
  ellipse(ctx, 500, 352, 46, 7, 'rgba(255,205,110,0.5)');
  ellipse(ctx, 500, 376, 32, 5, 'rgba(255,205,110,0.4)');

  // Dock planks and posts.
  rect(ctx, 0, 330, 620, 12, '#9a6b4f');
  for (let x = 8; x < 620; x += 42) line(ctx, x, 331, x, 341, 'rgba(80,50,30,0.45)', 2);
  for (const x of [36, 196, 356, 516]) rect(ctx, x, 340, 12, 42, '#7c543e');

  // Crates; the marked one carries a star, or a moon on the right.
  roundRect(ctx, 96, 298, 52, 34, 4, '#c89b6d');
  line(ctx, 96, 315, 148, 315, 'rgba(110,72,40,0.6)', 2.5);
  if (alt('crate-mark')) {
    circle(ctx, 122, 315, 10, '#fff3c4');
    circle(ctx, 127, 311, 8.5, '#c89b6d');
  } else {
    star(ctx, 122, 315, 11, '#fff3c4');
  }
  roundRect(ctx, 104, 272, 40, 28, 4, '#b98a5c');
  line(ctx, 104, 286, 144, 286, 'rgba(110,72,40,0.6)', 2.5);

  // The dock cat watches the boats.
  cat(ctx, 182, 322, 0.95, '#5d6d7e', null, !alt('cat-tail'));

  // Big fishing boat with the tall sail.
  line(ctx, 318, 252, 318, 372, '#6d4c41', 5);
  poly(ctx, [[322, 262], [322, 356], [384, 356]], alt('sail') ? '#ff8a75' : '#fdf3d8');
  poly(ctx, [[314, 276], [314, 356], [262, 356]], '#f7e3b8');
  line(ctx, 322, 262, 384, 356, 'rgba(120,90,60,0.5)', 2);
  if (!alt('flag')) poly(ctx, [[318, 240], [318, 258], [348, 249]], '#e2574c');
  poly(ctx, [[238, 368], [402, 368], [376, 400], [264, 400]], '#b85c48');
  rect(ctx, 238, 362, 164, 9, '#8e4636');
  circle(ctx, 292, 384, 7, '#fdf6ec');
  circle(ctx, 322, 384, 7, '#fdf6ec');
  circle(ctx, 352, 384, 7, '#fdf6ec');
  ellipse(ctx, 320, 408, 88, 8, 'rgba(255,255,255,0.28)');

  // Small rowing boat.
  poly(ctx, [[452, 392], [548, 392], [530, 416], [470, 416]], '#4e7d8a');
  rect(ctx, 452, 386, 96, 8, '#3d6572');
  line(ctx, 500, 386, 528, 362, '#8a6a4a', 4);
  ellipse(ctx, 500, 424, 56, 6, 'rgba(255,255,255,0.25)');

  // Buoy bobbing at the left.
  poly(ctx, [[74, 420], [106, 420], [98, 394], [82, 394]], alt('buoy') ? '#ffd54f' : '#e2574c');
  rect(ctx, 78, 404, 24, 7, '#fdf6ec');
  circle(ctx, 90, 390, 5, '#37474f');
  ellipse(ctx, 90, 426, 26, 5, 'rgba(255,255,255,0.35)');
}
