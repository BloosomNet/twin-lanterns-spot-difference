// Scene 2 — Night Market. Medium: counts and small props start to matter.
// `alt(id)` is true only on the right-hand picture.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, star,
  lantern, cat, person, signBoard, bunting,
} from './drawing-helpers.js';

export const marketDifferences = [
  { id: 'moon', x: 92, y: 70, r: 36, label: 'The moon waned to a crescent' },
  { id: 'new-star', x: 302, y: 58, r: 28, label: 'A new star appeared' },
  { id: 'awning', x: 312, y: 202, r: 36, label: 'One awning stripe turned pink' },
  { id: 'lantern-gone', x: 522, y: 148, r: 32, label: 'A market lantern is missing' },
  { id: 'sign', x: 125, y: 252, r: 34, label: 'The TEA sign now says PEA' },
  { id: 'balloon', x: 566, y: 228, r: 34, label: 'The balloon turned blue' },
  { id: 'hat', x: 312, y: 372, r: 32, label: 'The shopper lost his hat' },
  { id: 'jar', x: 472, y: 312, r: 30, label: 'One spice jar is gone' },
  { id: 'scarf', x: 208, y: 420, r: 32, label: "The market cat's scarf turned red" },
  { id: 'bulb', x: 392, y: 118, r: 28, label: 'One string bulb turned green' },
];

function stall(ctx, x, awningA, awningB, counter, altStripeAt = -1) {
  // Posts, striped awning with a scalloped edge, counter.
  rect(ctx, x + 8, 214, 9, 150, '#6d4c41');
  rect(ctx, x + 153, 214, 9, 150, '#6d4c41');
  for (let i = 0; i < 6; i++) {
    const colour = i === altStripeAt ? '#f48fb1' : (i % 2 ? awningB : awningA);
    poly(ctx, [[x - 6 + i * 30, 216], [x + 24 + i * 30, 216], [x + 14 + i * 30, 178], [x + 4 + i * 30, 178]], colour);
    circle(ctx, x + 9 + i * 30, 218, 15, colour);
  }
  rect(ctx, x, 330, 170, 16, counter);
  rect(ctx, x + 6, 346, 158, 62, '#5d4037');
  for (let i = 0; i < 5; i++) line(ctx, x + 22 + i * 32, 348, x + 22 + i * 32, 406, 'rgba(0,0,0,0.28)', 3);
}

function jar(ctx, x, y, colour) {
  roundRect(ctx, x - 11, y - 24, 22, 26, 5, colour);
  rect(ctx, x - 8, y - 30, 16, 7, '#8a6a4a');
  ellipse(ctx, x - 4, y - 14, 3.5, 7, 'rgba(255,255,255,0.4)');
}

function fruitPile(ctx, x, y, colour) {
  for (const [dx, dy] of [[-18, 0], [0, 0], [18, 0], [-9, -13], [9, -13], [0, -25]]) {
    circle(ctx, x + dx, y + dy, 10, colour);
    ellipse(ctx, x + dx - 3, y + dy - 4, 3, 2, 'rgba(255,255,255,0.45)');
  }
}

export function paintMarket(ctx, alt) {
  skyGradient(ctx, [[0, '#1d2447'], [0.55, '#33356b'], [1, '#57406e']]);
  const stars = [[180, 44], [238, 84], [352, 40], [428, 72], [500, 42], [566, 88], [140, 118], [262, 128], [470, 118]];
  for (const [x, y] of stars) star(ctx, x, y, 6, '#ffe9a8');
  if (alt('new-star')) star(ctx, 302, 58, 10, '#fff3c4');
  // Moon: full on the left, crescent on the right.
  circle(ctx, 92, 70, 44, 'rgba(255,236,180,0.18)');
  circle(ctx, 92, 70, 30, '#f7e7b4');
  circle(ctx, 80, 60, 6, 'rgba(210,180,120,0.55)');
  circle(ctx, 102, 82, 4.5, 'rgba(210,180,120,0.55)');
  if (alt('moon')) circle(ctx, 108, 62, 26, '#232a52');

  // Rooftops behind the stalls.
  poly(ctx, [[0, 210], [90, 150], [190, 210]], '#2a2f57');
  poly(ctx, [[150, 214], [280, 142], [410, 214]], '#252b52');
  poly(ctx, [[380, 212], [510, 148], [620, 212]], '#2a2f57');

  // String lights across the lane; one bulb changes colour.
  line(ctx, 10, 104, 610, 92, 'rgba(20,16,40,0.7)', 2);
  const bulbXs = [52, 122, 192, 262, 332, 392, 452, 522, 582];
  bulbXs.forEach((x, i) => {
    const y = 108 + Math.sin((i / (bulbXs.length - 1)) * Math.PI) * 16 - i * 1.2;
    line(ctx, x, y - 8, x, y, 'rgba(20,16,40,0.7)', 2);
    const colour = x === 392 && alt('bulb') ? '#69f0ae' : '#ffd873';
    circle(ctx, x, y + 6, 13, 'rgba(255,205,90,0.20)');
    circle(ctx, x, y + 6, 6.5, colour);
  });
  bunting(ctx, 16, 150, 300, 138, ['#ef6a6a', '#ffd54f', '#4fc3c3', '#ba8ce8'], 8, 20);

  // Hanging lanterns; the right-hand one vanishes.
  lantern(ctx, 196, 150, '#ff8a65');
  lantern(ctx, 356, 142, '#ffb74d');
  if (!alt('lantern-gone')) lantern(ctx, 522, 148, '#f48fb1');
  line(ctx, 196, 104, 196, 132, 'rgba(20,16,40,0.7)', 2);
  line(ctx, 356, 100, 356, 124, 'rgba(20,16,40,0.7)', 2);
  line(ctx, 522, 96, 522, 130, 'rgba(20,16,40,0.7)', 2);

  // Three stalls.
  stall(ctx, 36, '#e2574c', '#fdf3d8', '#a9714b');
  stall(ctx, 225, '#1f9e9a', '#fdf3d8', '#8a6a4a', alt('awning') ? 3 : -1);
  stall(ctx, 414, '#7e57c2', '#f3e5f5', '#a9714b');
  signBoard(ctx, 84, 238, 82, 28, '#8e4636', alt('sign') ? 'PEA' : 'TEA');
  signBoard(ctx, 262, 238, 96, 28, '#17635f', 'NOODLE');
  signBoard(ctx, 448, 238, 102, 28, '#5e35b1', 'SPICES');

  // Goods: teapots and cups, noodle bowls with steam, spice jars and fruit.
  ellipse(ctx, 82, 316, 24, 16, '#4fc3c3');
  poly(ctx, [[104, 308], [122, 300], [106, 320]], '#4fc3c3');
  circle(ctx, 82, 298, 6, '#37474f');
  for (const x of [140, 166]) {
    roundRect(ctx, x - 12, 308, 24, 16, 4, '#fdf6ec');
    ellipse(ctx, x, 308, 12, 4, '#c98a4b');
  }
  for (const x of [268, 312, 356]) {
    poly(ctx, [[x - 22, 306], [x + 22, 306], [x + 13, 328], [x - 13, 328]], '#fdf6ec');
    ellipse(ctx, x, 306, 22, 6, '#f2b25c');
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x - 6, 292);
    ctx.quadraticCurveTo(x - 12, 282, x - 5, 272);
    ctx.stroke();
  }
  jar(ctx, 440, 330, '#ef6a6a');
  if (!alt('jar')) jar(ctx, 472, 330, '#ffb74d');
  jar(ctx, 504, 330, '#81c784');
  fruitPile(ctx, 552, 322, '#ff9f43');
  fruitPile(ctx, 92, 352, '#e2574c');
  fruitPile(ctx, 500, 356, '#ba8ce8');

  // Lane floor with warm pools of light.
  rect(ctx, 0, 408, 620, 52, '#3d3358');
  ellipse(ctx, 120, 428, 110, 14, 'rgba(255,180,90,0.16)');
  ellipse(ctx, 330, 434, 120, 14, 'rgba(255,180,90,0.14)');
  ellipse(ctx, 520, 428, 100, 14, 'rgba(255,180,90,0.16)');

  // Shoppers and the market cat.
  person(ctx, 150, 442, 1.05, '#4e7d8a', '#ffd54f');
  person(ctx, 312, 444, 1.12, '#b85c48', alt('hat') ? null : '#37474f');
  person(ctx, 468, 442, 1.05, '#6a7ba2', '#f48fb1');
  roundRect(ctx, 330, 416, 26, 30, 5, '#c89b6d');
  line(ctx, 332, 416, 343, 402, '#8a6a4a', 3);
  cat(ctx, 208, 428, 1, '#f0a35e', alt('scarf') ? '#e2574c' : '#1f9e9a', true);

  // Balloon bunch at the right stall.
  line(ctx, 566, 262, 548, 330, 'rgba(255,255,255,0.6)', 2);
  line(ctx, 540, 276, 548, 330, 'rgba(255,255,255,0.6)', 2);
  ellipse(ctx, 566, 228, 24, 30, alt('balloon') ? '#5b8def' : '#ef5350');
  ellipse(ctx, 540, 250, 20, 25, '#ffd54f');
  ellipse(ctx, 558, 216, 7, 11, 'rgba(255,255,255,0.45)');
  poly(ctx, [[562, 258], [570, 258], [566, 266]], alt('balloon') ? '#5b8def' : '#ef5350');
}
