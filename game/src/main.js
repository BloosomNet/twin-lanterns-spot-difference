// Twin Lanterns boot and render loop: paint both pictures every frame, ring
// the finds on both, pulse hints, burst sparks, and keep the clock honest.
import { PANEL_W, PANEL_H } from './drawing-helpers.js';
import { SpotGame } from './game-state.js';
import { SCENES } from './scenes.js';
import { buildSceneTabs, updateHud } from './hud.js';
import { attachInput } from './input.js';
import { sounds, setMuted, isMuted } from './audio.js';

const game = new SpotGame();
const canvases = [document.getElementById('panelLeft'), document.getElementById('panelRight')];
const contexts = canvases.map((canvas) => canvas.getContext('2d'));
const cursor = { panel: 1, x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
let sparks = [];
let wrongMarks = [];
let shakeUntil = 0;
let lastWholeSecond = Math.ceil(game.timeLeft);

function burst(x, y) {
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2;
    sparks.push({
      x, y,
      vx: Math.cos(angle) * (40 + (i % 5) * 16),
      vy: Math.sin(angle) * (40 + (i % 5) * 16) - 24,
      born: performance.now(),
      colour: ['#ffd54f', '#ff8a65', '#4fc3c3', '#ffffff'][i % 4],
    });
  }
}

function drawFoundRing(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 240) * 0.045;
  ctx.strokeStyle = '#ffcf3f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, Math.max(diff.r, 26) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, Math.max(diff.r, 26) * pulse + 4, 0, Math.PI * 2);
  ctx.stroke();
  // Check badge at the ring's shoulder.
  const bx = diff.x + Math.max(diff.r, 26) * 0.72;
  const by = diff.y - Math.max(diff.r, 26) * 0.72;
  ctx.fillStyle = '#2e9e5b';
  ctx.beginPath();
  ctx.arc(bx, by, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 6.5, by - 5);
  ctx.stroke();
}

function drawPanel(ctx, isRight, panelIndex, now) {
  ctx.save();
  if (now < shakeUntil) {
    ctx.translate(Math.sin(now / 18) * 4, 0);
  }
  game.scene.paint(ctx, (id) => isRight && game.scene.differences.some((d) => d.id === id));
  for (const diff of game.scene.differences) {
    if (game.found.has(diff.id)) drawFoundRing(ctx, diff, now);
  }
  // Hint: a breathing lantern glow around the hiding place, never a pinpoint.
  if (game.hintTarget && now < game.hintUntil) {
    const t = game.hintTarget;
    const radius = 74 + Math.sin(now / 160) * 12;
    const glow = ctx.createRadialGradient(t.x, t.y, 8, t.x, t.y, radius);
    glow.addColorStop(0, 'rgba(255,213,79,0.42)');
    glow.addColorStop(1, 'rgba(255,213,79,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(t.x, t.y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,213,79,0.85)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.arc(t.x, t.y, radius * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Wrong-click crosses fade where they landed.
  wrongMarks = wrongMarks.filter((mark) => now - mark.born < 650);
  for (const mark of wrongMarks) {
    if (mark.panel !== panelIndex) continue;
    const fade = 1 - (now - mark.born) / 650;
    ctx.strokeStyle = `rgba(229,57,53,${fade})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mark.x - 13, mark.y - 13);
    ctx.lineTo(mark.x + 13, mark.y + 13);
    ctx.moveTo(mark.x + 13, mark.y - 13);
    ctx.lineTo(mark.x - 13, mark.y + 13);
    ctx.stroke();
  }
  // Sparks from the latest find, on both pictures.
  sparks = sparks.filter((spark) => now - spark.born < 700);
  for (const spark of sparks) {
    const age = (now - spark.born) / 1000;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.7);
    ctx.fillStyle = spark.colour;
    ctx.beginPath();
    ctx.arc(spark.x + spark.vx * age, spark.y + spark.vy * age + 130 * age * age, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Keyboard crosshair.
  if (cursor.visible && cursor.panel === panelIndex) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cursor.x, cursor.y, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ff8a3d';
    ctx.lineWidth = 2.4;
    for (const [dx, dy] of [[-26, 0], [26, 0], [0, -26], [0, 26]]) {
      ctx.beginPath();
      ctx.moveTo(cursor.x + dx * 0.65, cursor.y + dy * 0.65);
      ctx.lineTo(cursor.x + dx, cursor.y + dy);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function refreshTabs() {
  buildSceneTabs(game, pickScene);
}

function pickScene(index) {
  if (game.state === 'won') game.sceneScore = 0; // a cleared scene's score is banked
  game.startScene(index); // an unfinished scene's points are handed back
  sparks = [];
  wrongMarks = [];
  refreshTabs();
  updateHud(game);
}

function restart() {
  const index = game.sceneIndex;
  game.startScene(index);
  sparks = [];
  wrongMarks = [];
  updateHud(game);
}

function guess(x, y, panel) {
  const result = game.guess(x, y);
  if (result.kind === 'found') {
    burst(result.difference.x, result.difference.y);
    sounds.found(game.streak);
    if (game.state === 'won') sounds.win();
    refreshTabs();
  } else if (result.kind === 'wrong') {
    wrongMarks.push({ x, y, panel, born: performance.now() });
    shakeUntil = performance.now() + 260;
    sounds.wrong();
    if (game.state === 'lost') sounds.lose();
  }
  updateHud(game);
}

function hint() {
  if (game.useHint(performance.now())) sounds.hint();
  updateHud(game);
}

function toggleMute() {
  setMuted(!isMuted());
  document.getElementById('muteBtn').textContent = isMuted() ? '♪ Sound off' : '♪ Sound on';
}

document.getElementById('hintBtn').addEventListener('click', hint);
document.getElementById('restartBtn').addEventListener('click', restart);
document.getElementById('muteBtn').addEventListener('click', toggleMute);
document.getElementById('nextBtn').addEventListener('click', () => {
  if (game.state === 'won' && game.sceneIndex < SCENES.length - 1) pickScene(game.sceneIndex + 1);
  else if (game.state === 'won') pickScene(0);
  else restart();
});
attachInput(canvases, cursor, { guess, hint, restart, mute: toggleMute, pickScene });

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - previous) / 1000);
  previous = now;
  const wasPlaying = game.state === 'playing';
  game.tick(dt);
  if (wasPlaying && game.state === 'lost') {
    sounds.lose();
    updateHud(game);
  }
  const whole = Math.ceil(game.timeLeft);
  if (whole !== lastWholeSecond) {
    lastWholeSecond = whole;
    if (game.state === 'playing' && whole <= 10 && whole > 0) sounds.tick();
    updateHud(game);
  }
  drawPanel(contexts[0], false, 0, now);
  drawPanel(contexts[1], true, 1, now);
  requestAnimationFrame(frame);
}

refreshTabs();
updateHud(game);
requestAnimationFrame(frame);
