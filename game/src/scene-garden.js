// Scene 3 — Garden Tea. Harder: the differences hide inside a busy garden.
// `alt(id)` is true only on the right-hand picture.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, cloud, bird,
  tree, windowPane, cat, flower, grassTufts,
} from './drawing-helpers.js';

export const gardenDifferences = [
  { id: 'cloud', x: 150, y: 66, r: 38, label: 'The little cloud drifted away' },
  { id: 'butterfly', x: 468, y: 148, r: 30, label: 'One butterfly is missing' },
  { id: 'birdhouse', x: 92, y: 202, r: 32, label: 'The birdhouse roof turned blue' },
  { id: 'curtain', x: 218, y: 238, r: 32, label: 'The cottage curtains closed' },
  { id: 'apple', x: 508, y: 182, r: 30, label: 'An apple fell from the tree' },
  { id: 'teapot', x: 332, y: 356, r: 36, label: 'The teapot turned red' },
  { id: 'fence', x: 522, y: 330, r: 32, label: 'A fence plank is missing' },
  { id: 'flowers', x: 92, y: 402, r: 36, label: 'The pink flowers turned white' },
  { id: 'watering-can', x: 432, y: 414, r: 32, label: 'The watering can turned yellow' },
  { id: 'path-stone', x: 286, y: 432, r: 30, label: 'The heart stone lost its heart' },
];

function butterfly(ctx, x, y, wing) {
  ellipse(ctx, x - 11, y - 6, 12, 8, wing);
  ellipse(ctx, x + 11, y - 6, 12, 8, wing);
  ellipse(ctx, x - 9, y + 7, 9, 6, wing);
  ellipse(ctx, x + 9, y + 7, 9, 6, wing);
  ellipse(ctx, x, y, 3.5, 11, '#4a3226');
  line(ctx, x, y - 10, x - 8, y - 20, '#4a3226', 2);
  line(ctx, x, y - 10, x + 8, y - 20, '#4a3226', 2);
}

function fenceRun(ctx, x1, x2, y, gapAt = -1) {
  line(ctx, x1, y + 14, x2, y + 14, '#a9805a', 5);
  line(ctx, x1, y + 38, x2, y + 38, '#a9805a', 5);
  for (let x = x1; x <= x2; x += 30) {
    if (Math.abs(x - gapAt) < 4) continue;
    poly(ctx, [[x - 8, y + 52], [x + 8, y + 52], [x + 8, y + 6], [x, y - 6], [x - 8, y + 6]], '#c8a06d');
  }
}

export function paintGarden(ctx, alt) {
  skyGradient(ctx, [[0, '#a8dcf0'], [0.5, '#d8f3dc'], [1, '#eaf7d8']]);
  circle(ctx, 548, 62, 40, 'rgba(255,220,120,0.4)');
  circle(ctx, 548, 62, 27, '#ffd873');
  if (!alt('cloud')) cloud(ctx, 150, 66, 0.95, 'rgba(255,255,255,0.95)');
  cloud(ctx, 372, 52, 0.8, 'rgba(255,255,255,0.9)');
  bird(ctx, 262, 96, 0.9, '#5d7d8a');
  bird(ctx, 300, 80, 0.75, '#5d7d8a');

  // Rolling lawn.
  ellipse(ctx, 90, 520, 340, 190, '#8fce7a');
  ellipse(ctx, 540, 530, 360, 200, '#7cc46a');
  rect(ctx, 0, 392, 620, 68, '#86c96f');
  grassTufts(ctx, [[40, 440], [150, 452], [470, 446], [580, 438], [360, 452], [210, 442]], '#5da653');

  // Cottage with a thatched roof and chimney smoke.
  rect(ctx, 150, 216, 180, 128, '#fdf3d8');
  poly(ctx, [[132, 222], [348, 222], [306, 156], [174, 156]], '#b5793f');
  for (let i = 0; i < 7; i++) line(ctx, 168 + i * 24, 168, 156 + i * 26, 216, 'rgba(120,76,36,0.5)', 3);
  rect(ctx, 282, 128, 26, 44, '#a9714b');
  circle(ctx, 300, 112, 11, 'rgba(255,255,255,0.85)');
  circle(ctx, 314, 94, 14, 'rgba(255,255,255,0.75)');
  circle(ctx, 332, 74, 17, 'rgba(255,255,255,0.6)');
  // Window: open curtains on the left, closed on the right.
  windowPane(ctx, 196, 226, 44, 48, true, '#8a6a4a');
  if (alt('curtain')) {
    rect(ctx, 196, 226, 21, 48, '#ef8fa8');
    rect(ctx, 219, 226, 21, 48, '#ef8fa8');
    line(ctx, 218, 226, 218, 274, '#d96b8a', 3);
  } else {
    poly(ctx, [[196, 226], [210, 226], [196, 258]], '#ef8fa8');
    poly(ctx, [[240, 226], [226, 226], [240, 258]], '#ef8fa8');
  }
  windowPane(ctx, 272, 226, 36, 42, false, '#8a6a4a');
  roundRect(ctx, 196, 282, 52, 14, 5, '#a9714b');
  for (const x of [206, 222, 238]) flower(ctx, x, 292, 0.7, '#ef6a6a');
  // Door with a wreath.
  roundRect(ctx, 262, 272, 44, 72, 8, '#5d8a66');
  circle(ctx, 284, 296, 13, '#3e7d46');
  circle(ctx, 284, 296, 8, '#5d8a66');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, 284 + Math.cos(a) * 11, 296 + Math.sin(a) * 11, 3.4, '#ef6a6a');
  }
  circle(ctx, 298, 312, 3.4, '#ffd54f');

  // Birdhouse on its pole.
  rect(ctx, 88, 226, 8, 118, '#8a6a4a');
  rect(ctx, 66, 196, 52, 42, '#f2b25c');
  poly(ctx, [[58, 198], [126, 198], [92, 170]], alt('birdhouse') ? '#5b8def' : '#e2574c');
  circle(ctx, 92, 214, 10, '#5d4037');
  line(ctx, 80, 232, 104, 232, '#8a6a4a', 4);
  bird(ctx, 92, 250, 0.8, '#7e57c2');

  // Big apple tree; one apple is gone on the right.
  tree(ctx, 508, 356, 1.55, '#4e9a51');
  const apples = [[462, 238], [508, 182], [552, 226], [486, 272], [540, 282], [520, 238]];
  for (const [x, y] of apples) {
    if (x === 508 && alt('apple')) continue;
    circle(ctx, x, y, 9, '#e2574c');
    ellipse(ctx, x + 6, y - 9, 6, 3.4, '#66bb6a');
    ellipse(ctx, x - 3, y - 3, 2.6, 2, 'rgba(255,255,255,0.6)');
  }
  // Swing hanging from a branch.
  line(ctx, 452, 262, 446, 330, '#8a6a4a', 3);
  line(ctx, 486, 262, 480, 330, '#8a6a4a', 3);
  rect(ctx, 438, 330, 52, 9, '#a9714b');

  // Fences; one plank is missing on the right.
  fenceRun(ctx, 24, 144, 318);
  fenceRun(ctx, 372, 602, 318, alt('fence') ? 522 : -1);

  // Butterflies over the beds.
  butterfly(ctx, 392, 180, '#ba8ce8');
  if (!alt('butterfly')) butterfly(ctx, 468, 148, '#ffb74d');
  butterfly(ctx, 140, 140, '#4fc3c3');

  // Flower beds.
  ellipse(ctx, 92, 420, 86, 26, '#7a5a3e');
  const bedColour = alt('flowers') ? '#ffffff' : '#f48fb1';
  for (const [x, y] of [[52, 412], [80, 404], [108, 410], [66, 424], [96, 422], [126, 418]]) {
    flower(ctx, x, y + 14, 1, bedColour);
  }
  ellipse(ctx, 540, 424, 78, 24, '#7a5a3e');
  for (const [x, y] of [[500, 416], [530, 408], [560, 414], [516, 428], [548, 426]]) {
    flower(ctx, x, y + 14, 1, '#ffd54f');
  }

  // Stepping-stone path; the middle stone carries a heart, or not.
  const stones = [[250, 446, 40], [286, 432, 34], [316, 414, 28], [292, 392, 24]];
  for (const [x, y, w] of stones) ellipse(ctx, x, y, w / 2, w / 4.4, '#cfd4c8');
  if (!alt('path-stone')) {
    ctx.fillStyle = '#ef8fa8';
    ctx.beginPath();
    ctx.moveTo(286, 438);
    ctx.bezierCurveTo(272, 426, 280, 416, 286, 424);
    ctx.bezierCurveTo(292, 416, 300, 426, 286, 438);
    ctx.fill();
  }

  // Tea table in the foreground.
  ellipse(ctx, 332, 392, 96, 16, '#fdf6ec');
  rect(ctx, 326, 392, 12, 44, '#8a6a4a');
  ellipse(ctx, 332, 440, 42, 8, '#8a6a4a');
  // Teapot, cups and a cake stand.
  ellipse(ctx, 332, 362, 30, 22, alt('teapot') ? '#e2574c' : '#1f9e9a');
  poly(ctx, [[304, 356], [282, 344], [300, 372]], alt('teapot') ? '#e2574c' : '#1f9e9a');
  ctx.strokeStyle = alt('teapot') ? '#c94f43' : '#17635f';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(364, 360, 13, -Math.PI / 2.4, Math.PI / 2.4);
  ctx.stroke();
  circle(ctx, 332, 338, 7, '#37474f');
  ctx.strokeStyle = 'rgba(120,160,170,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(286, 338);
  ctx.quadraticCurveTo(278, 326, 286, 314);
  ctx.stroke();
  for (const x of [272, 392]) {
    roundRect(ctx, x - 15, 368, 30, 18, 5, '#ffffff');
    ellipse(ctx, x, 368, 15, 5, '#c98a4b');
  }
  line(ctx, 420, 386, 420, 362, '#b0a89a', 4);
  ellipse(ctx, 420, 362, 30, 7, '#fdf6ec');
  poly(ctx, [[398, 362], [442, 362], [434, 338], [406, 338]], '#f8bbd0');
  circle(ctx, 420, 334, 7, '#e2574c');

  // Watering can by the bed.
  const can = alt('watering-can') ? '#ffd54f' : '#5b8def';
  roundRect(ctx, 414, 402, 38, 28, 6, can);
  poly(ctx, [[414, 410], [392, 396], [398, 388], [416, 400]], can);
  circle(ctx, 394, 392, 7, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(456, 414, 11, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  // Garden cat asleep by the table.
  cat(ctx, 196, 428, 0.95, '#f0a35e', '#ef8fa8', false);
}
