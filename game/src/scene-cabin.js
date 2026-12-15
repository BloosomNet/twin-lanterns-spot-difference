// Scene 4 — Cabin Dusk. Hardest: small, quiet changes in a dark scene.
// `alt(id)` is true only on the right-hand picture.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, star,
  pineTree, windowPane, lantern, cat,
} from './drawing-helpers.js';

export const cabinDifferences = [
  { id: 'star', x: 252, y: 58, r: 28, label: 'One star went out' },
  { id: 'smoke', x: 258, y: 178, r: 32, label: 'The chimney smoke thinned' },
  { id: 'owl-eyes', x: 468, y: 166, r: 30, label: 'The owl closed its eyes' },
  { id: 'window', x: 208, y: 284, r: 30, label: 'The cabin window went dark' },
  { id: 'pine-snow', x: 104, y: 292, r: 34, label: 'Snow slipped off one pine' },
  { id: 'sign-arrow', x: 396, y: 332, r: 32, label: 'The trail sign points the other way' },
  { id: 'tent-stripe', x: 502, y: 352, r: 34, label: 'The tent stripe turned teal' },
  { id: 'campfire', x: 332, y: 402, r: 34, label: 'The campfire burned lower' },
  { id: 'canoe', x: 148, y: 424, r: 36, label: 'The canoe turned green' },
  { id: 'reflection', x: 208, y: 436, r: 30, label: 'The window reflection vanished' },
];

function mountain(ctx, x, base, w, h, rock, snow) {
  poly(ctx, [[x - w / 2, base], [x + w / 2, base], [x, base - h]], rock);
  poly(ctx, [[x - w * 0.16, base - h * 0.68], [x + w * 0.16, base - h * 0.68], [x, base - h]], snow);
  poly(ctx, [[x, base - h], [x + w / 2, base], [x + w * 0.12, base]], 'rgba(30,28,64,0.25)');
}

function owl(ctx, x, y, eyesOpen) {
  ellipse(ctx, x, y, 17, 22, '#8a6a4a');
  ellipse(ctx, x, y + 8, 11, 13, '#e8d5b5');
  poly(ctx, [[x - 15, y - 16], [x - 7, y - 26], [x - 2, y - 15]], '#8a6a4a');
  poly(ctx, [[x + 15, y - 16], [x + 7, y - 26], [x + 2, y - 15]], '#8a6a4a');
  if (eyesOpen) {
    circle(ctx, x - 6.5, y - 8, 5, '#ffffff');
    circle(ctx, x + 6.5, y - 8, 5, '#ffffff');
    circle(ctx, x - 6.5, y - 8, 2.6, '#263238');
    circle(ctx, x + 6.5, y - 8, 2.6, '#263238');
  } else {
    line(ctx, x - 11, y - 8, x - 2, y - 8, '#4a3226', 2.6);
    line(ctx, x + 2, y - 8, x + 11, y - 8, '#4a3226', 2.6);
  }
  poly(ctx, [[x - 3.4, y - 1], [x + 3.4, y - 1], [x, y + 4]], '#f2a541');
  ellipse(ctx, x - 17, y + 4, 6, 14, '#75573c');
  ellipse(ctx, x + 17, y + 4, 6, 14, '#75573c');
}

export function paintCabin(ctx, alt) {
  skyGradient(ctx, [[0, '#2b2a5e'], [0.5, '#6a4a7e'], [0.78, '#c96f6a'], [1, '#e89a6a']]);
  const stars = [[60, 48], [132, 82], [196, 40], [330, 66], [404, 38], [520, 74], [580, 44], [452, 104]];
  for (const [x, y] of stars) star(ctx, x, y, 5.5, '#ffe9a8');
  if (!alt('star')) star(ctx, 252, 58, 8.5, '#fff3c4');
  circle(ctx, 562, 118, 34, 'rgba(255,236,180,0.16)');
  circle(ctx, 562, 118, 21, '#f7e7b4');
  circle(ctx, 574, 110, 18, '#4a3a6e');

  mountain(ctx, 120, 330, 300, 210, '#4a4478', '#e8e4f5');
  mountain(ctx, 330, 336, 340, 250, '#3d3a6e', '#f2eef8');
  mountain(ctx, 540, 330, 280, 190, '#4a4478', '#e8e4f5');

  // Shore and lake.
  rect(ctx, 0, 330, 620, 44, '#3f5a52');
  const lake = ctx.createLinearGradient(0, 374, 0, 460);
  lake.addColorStop(0, '#4a6a9e');
  lake.addColorStop(1, '#2c4470');
  ctx.fillStyle = lake;
  ctx.fillRect(0, 374, 620, 86);
  ctx.strokeStyle = 'rgba(255,220,180,0.45)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const [x, y, w] of [[60, 398, 40], [300, 392, 52], [470, 406, 44], [360, 436, 58], [540, 442, 40], [90, 448, 34]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }
  // Warm window reflection in the lake; gone on the right.
  if (!alt('reflection')) {
    ellipse(ctx, 208, 436, 30, 7, 'rgba(255,205,90,0.55)');
    ellipse(ctx, 208, 448, 20, 5, 'rgba(255,205,90,0.4)');
  }
  ellipse(ctx, 556, 420, 24, 5, 'rgba(247,231,180,0.45)');

  // Pines along the shore; one loses its snow.
  pineTree(ctx, 44, 356, 1.15, '#2e5a4c', '#e8e4f5');
  pineTree(ctx, 104, 366, 1.35, '#356854', alt('pine-snow') ? null : '#e8e4f5');
  pineTree(ctx, 330, 352, 0.95, '#2e5a4c', '#e8e4f5');
  pineTree(ctx, 596, 362, 1.25, '#356854', '#e8e4f5');
  pineTree(ctx, 556, 348, 0.9, '#2e5a4c', '#e8e4f5');

  // Log cabin with a stone chimney.
  rect(ctx, 148, 252, 150, 96, '#8a5f43');
  for (let i = 0; i < 6; i++) line(ctx, 150, 266 + i * 15, 296, 266 + i * 15, 'rgba(70,44,26,0.55)', 3);
  poly(ctx, [[132, 258], [314, 258], [272, 204], [174, 204]], '#5d4037');
  poly(ctx, [[174, 204], [272, 204], [258, 222], [188, 222]], '#e8e4f5');
  rect(ctx, 244, 168, 26, 48, '#7d7d8c');
  line(ctx, 244, 184, 270, 184, 'rgba(50,50,70,0.5)', 3);
  line(ctx, 244, 200, 270, 200, 'rgba(50,50,70,0.5)', 3);
  // Smoke curls; thinner on the right.
  circle(ctx, 262, 152, 10, 'rgba(240,238,250,0.85)');
  if (!alt('smoke')) {
    circle(ctx, 252, 132, 13, 'rgba(240,238,250,0.7)');
    circle(ctx, 262, 108, 16, 'rgba(240,238,250,0.5)');
  }
  windowPane(ctx, 192, 268, 32, 34, !alt('window'), '#4a3226');
  windowPane(ctx, 252, 268, 28, 30, true, '#4a3226');
  roundRect(ctx, 158, 292, 36, 56, 6, '#5d4037');
  circle(ctx, 186, 322, 3.2, '#ffd54f');
  lantern(ctx, 140, 292, '#ffb74d');
  // Wood pile.
  for (const [x, y] of [[306, 336], [322, 336], [314, 322]]) {
    circle(ctx, x, y, 9, '#c8a06d');
    circle(ctx, x, y, 4.5, '#a9805a');
  }

  // Owl on a bare branch.
  line(ctx, 420, 206, 520, 188, '#4a3226', 7);
  line(ctx, 470, 196, 492, 168, '#4a3226', 4);
  line(ctx, 446, 202, 432, 178, '#4a3226', 4);
  owl(ctx, 468, 166, !alt('owl-eyes'));

  // Trail signpost; the arrow flips.
  rect(ctx, 392, 318, 8, 56, '#6d4c41');
  if (alt('sign-arrow')) {
    poly(ctx, [[356, 322], [424, 322], [424, 342], [356, 342], [342, 332]], '#a9714b');
  } else {
    poly(ctx, [[368, 322], [436, 322], [450, 332], [436, 342], [368, 342]], '#a9714b');
  }
  ctx.fillStyle = '#fff8e1';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LAKE', 396, 333);

  // Tent with a striped band.
  poly(ctx, [[438, 378], [566, 378], [502, 292]], '#e07a4f');
  poly(ctx, [[466, 378], [538, 378], [502, 316]], '#c95f38');
  poly(ctx, [[486, 378], [518, 378], [502, 340]], '#4a3226');
  poly(ctx, [[462, 344], [542, 344], [530, 328], [474, 328]], alt('tent-stripe') ? '#1f9e9a' : '#ffd54f');
  line(ctx, 502, 292, 502, 276, '#6d4c41', 4);
  poly(ctx, [[502, 276], [502, 290], [524, 283]], '#ffd54f');
  lantern(ctx, 574, 356, '#ffb74d');

  // Campfire between cabin and tent; it burns lower on the right.
  ellipse(ctx, 332, 424, 52, 12, 'rgba(255,170,80,0.28)');
  for (const [x, y] of [[300, 420], [322, 428], [346, 428], [364, 420]]) {
    ellipse(ctx, x, y, 11, 8, '#8d8fa3');
  }
  line(ctx, 308, 420, 356, 406, '#6d4c41', 7);
  line(ctx, 356, 420, 308, 406, '#7c543e', 7);
  const flameTop = alt('campfire') ? 392 : 368;
  poly(ctx, [[314, 414], [350, 414], [332, flameTop]], '#ff8a3d');
  poly(ctx, [[322, 414], [342, 414], [332, flameTop + 16]], '#ffd54f');
  circle(ctx, 322, flameTop - 8, 3, '#ffcc80');
  circle(ctx, 344, flameTop - 16, 2.4, '#ffcc80');
  // Log bench and the cabin cat.
  roundRect(ctx, 272, 428, 54, 13, 6, '#8a5f43');
  cat(ctx, 252, 430, 0.85, '#37474f', '#ffd54f', true);

  // Canoe at the shore.
  poly(ctx, [[84, 416], [212, 416], [188, 438], [108, 438]], alt('canoe') ? '#3e7d46' : '#b85c48');
  rect(ctx, 84, 410, 128, 8, alt('canoe') ? '#2f6238' : '#8e4636');
  line(ctx, 150, 410, 176, 386, '#c8a06d', 5);
  ellipse(ctx, 182, 382, 7, 12, '#c8a06d');
  ellipse(ctx, 148, 446, 70, 6, 'rgba(255,255,255,0.22)');
}
