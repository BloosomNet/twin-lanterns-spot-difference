// Shared canvas drawing primitives for the four Twin Lanterns scenes.
// Every scene painter builds its picture from these small named pieces, so a
// difference is always one changed piece: a colour, a count, a missing prop.

export const PANEL_W = 620;
export const PANEL_H = 460;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 3) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function cloud(ctx, x, y, scale, colour) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, colour);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 30 * scale, 13 * scale, colour);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 32 * scale, 14 * scale, colour);
  ellipse(ctx, x + 2 * scale, y - 11 * scale, 28 * scale, 15 * scale, colour);
}

export function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function bird(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.6 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}

export function tree(ctx, x, y, scale, leaf, trunk = '#6b4632') {
  rect(ctx, x - 5 * scale, y - 52 * scale, 10 * scale, 54 * scale, trunk);
  circle(ctx, x, y - 86 * scale, 38 * scale, leaf);
  circle(ctx, x - 30 * scale, y - 62 * scale, 27 * scale, leaf);
  circle(ctx, x + 30 * scale, y - 62 * scale, 27 * scale, leaf);
  circle(ctx, x - 12 * scale, y - 96 * scale, 12 * scale, 'rgba(255,255,255,0.16)');
}

export function pineTree(ctx, x, y, scale, leaf, snow = null) {
  rect(ctx, x - 4 * scale, y - 26 * scale, 8 * scale, 28 * scale, '#5a3d2c');
  for (let i = 0; i < 3; i++) {
    const w = (46 - i * 11) * scale;
    const top = y - (112 - i * 30) * scale;
    poly(ctx, [[x - w / 2, top + 44 * scale], [x + w / 2, top + 44 * scale], [x, top]], leaf);
    if (snow) poly(ctx, [[x - w / 4, top + 22 * scale], [x + w / 4, top + 22 * scale], [x, top]], snow);
  }
}

export function lantern(ctx, x, y, colour, glow = true) {
  if (glow) circle(ctx, x, y, 21, 'rgba(255,196,86,0.22)');
  ellipse(ctx, x, y, 12, 15, colour);
  rect(ctx, x - 6, y - 18, 12, 5, '#7c4a2d');
  rect(ctx, x - 6, y + 13, 12, 5, '#7c4a2d');
  line(ctx, x, y + 18, x, y + 27, '#e8b34b', 2);
  ellipse(ctx, x - 4, y - 4, 3.5, 6, 'rgba(255,255,255,0.45)');
}

export function windowPane(ctx, x, y, w, h, lit, frame = '#5d4037') {
  rect(ctx, x - 3, y - 3, w + 6, h + 6, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd873' : '#33475e');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2.5);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2.5);
  if (lit) ellipse(ctx, x + w / 2, y + h / 2, w * 0.9, h * 0.9, 'rgba(255,205,90,0.14)');
}

export function cat(ctx, x, y, scale, body, scarf = null, tailUp = true) {
  // Sitting cat in profile-ish front view: body, head, ears, tail, eyes.
  ellipse(ctx, x, y, 20 * scale, 16 * scale, body);
  circle(ctx, x, y - 22 * scale, 15 * scale, body);
  poly(ctx, [[x - 13 * scale, y - 30 * scale], [x - 5 * scale, y - 44 * scale], [x - 1 * scale, y - 30 * scale]], body);
  poly(ctx, [[x + 13 * scale, y - 30 * scale], [x + 5 * scale, y - 44 * scale], [x + 1 * scale, y - 30 * scale]], body);
  ctx.strokeStyle = body;
  ctx.lineWidth = 6 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(x + 17 * scale, y + 6 * scale);
    ctx.quadraticCurveTo(x + 36 * scale, y - 4 * scale, x + 31 * scale, y - 30 * scale);
  } else {
    ctx.moveTo(x + 17 * scale, y + 8 * scale);
    ctx.quadraticCurveTo(x + 38 * scale, y + 12 * scale, x + 44 * scale, y + 2 * scale);
  }
  ctx.stroke();
  circle(ctx, x - 5.5 * scale, y - 23 * scale, 2 * scale, '#263238');
  circle(ctx, x + 5.5 * scale, y - 23 * scale, 2 * scale, '#263238');
  poly(ctx, [[x - 2.4 * scale, y - 17 * scale], [x + 2.4 * scale, y - 17 * scale], [x, y - 14 * scale]], '#e88ca0');
  if (scarf) {
    roundRect(ctx, x - 13 * scale, y - 11 * scale, 26 * scale, 8 * scale, 4 * scale, scarf);
    rect(ctx, x + 6 * scale, y - 4 * scale, 7 * scale, 15 * scale, scarf);
  }
}

export function person(ctx, x, y, scale, coat, hat = null, skin = '#f2c49b') {
  circle(ctx, x, y - 44 * scale, 11 * scale, skin);
  poly(ctx, [[x - 13 * scale, y], [x + 13 * scale, y], [x + 9 * scale, y - 34 * scale], [x - 9 * scale, y - 34 * scale]], coat);
  line(ctx, x - 9 * scale, y - 28 * scale, x - 20 * scale, y - 8 * scale, coat, 6 * scale);
  line(ctx, x + 9 * scale, y - 28 * scale, x + 20 * scale, y - 8 * scale, coat, 6 * scale);
  if (hat) {
    ellipse(ctx, x, y - 53 * scale, 16 * scale, 5 * scale, hat);
    roundRect(ctx, x - 10 * scale, y - 66 * scale, 20 * scale, 14 * scale, 5 * scale, hat);
  } else {
    ctx.fillStyle = '#4a3226';
    ctx.beginPath();
    ctx.arc(x, y - 47 * scale, 11 * scale, Math.PI, Math.PI * 2);
    ctx.fill();
  }
}

export function flower(ctx, x, y, scale, petal, centre = '#ffd54f') {
  line(ctx, x, y, x, y - 16 * scale, '#3e7d46', 2.5 * scale);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 7 * scale, y - 20 * scale + Math.sin(a) * 7 * scale, 5.5 * scale, petal);
  }
  circle(ctx, x, y - 20 * scale, 4 * scale, centre);
}

export function signBoard(ctx, x, y, w, h, board, text, ink = '#fff8e1') {
  roundRect(ctx, x, y, w, h, 6, board);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 3, w - 6, h - 6, 4);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = `bold ${Math.round(h * 0.52)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function bunting(ctx, x1, y1, x2, y2, colours, count = 9, sag = 26) {
  ctx.strokeStyle = 'rgba(40,30,50,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[px - 9, py], [px + 9, py], [px, py + 18]], colours[i % colours.length]);
  }
}

export function grassTufts(ctx, seedPoints, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const [x, y] of seedPoints) {
    for (const dx of [-5, 0, 5]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y);
      ctx.quadraticCurveTo(x + dx * 1.6, y - 9, x + dx * 2.1, y - 14);
      ctx.stroke();
    }
  }
}
