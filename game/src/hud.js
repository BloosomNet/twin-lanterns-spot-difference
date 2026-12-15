// Everything around the two pictures: scene tabs, the big remain counter,
// found pips and label chips, the timer bar, and the win/lose banner.
import { SCENES } from './scenes.js';
import { formatClock } from './game-state.js';

const el = (id) => document.getElementById(id);

export function buildSceneTabs(game, onPick) {
  const tabs = el('sceneTabs');
  tabs.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'scene-tab' + (i === game.sceneIndex ? ' active' : '');
    const stars = game.bestStars[i] ? ` ${'★'.repeat(game.bestStars[i])}` : '';
    button.innerHTML = `<strong>${i + 1}. ${scene.name}</strong><span>${scene.difficulty}${stars}</span>`;
    button.addEventListener('click', () => onPick(i));
    tabs.appendChild(button);
  });
}

export function updateHud(game) {
  el('remainBig').textContent = game.remain;
  el('remainWord').textContent = game.remain === 1 ? 'difference to find' : 'differences to find';
  el('foundCount').textContent = `${game.found.size} found`;
  el('score').textContent = game.totalScore.toLocaleString('en-US');
  el('streak').textContent = game.streak > 1 ? `×${game.streak} streak` : '—';
  el('mistakes').textContent = game.mistakes;
  el('hintBtn').textContent = `Hint (${game.hintsLeft})`;
  el('hintBtn').disabled = game.hintsLeft <= 0 || game.state !== 'playing';
  el('message').textContent = game.message;
  el('sceneBlurb').textContent = game.scene.blurb;

  const clock = el('timerText');
  clock.textContent = formatClock(game.timeLeft);
  clock.classList.toggle('urgent', game.timeLeft <= 30 && game.state === 'playing');
  const bar = el('timerBar');
  const fraction = Math.max(0, game.timeLeft / game.scene.seconds);
  bar.style.width = `${fraction * 100}%`;
  bar.classList.toggle('urgent', fraction <= 0.18);

  const pips = el('pips');
  pips.innerHTML = '';
  game.scene.differences.forEach((diff) => {
    const pip = document.createElement('span');
    pip.className = 'pip' + (game.found.has(diff.id) ? ' found' : '');
    pip.textContent = game.found.has(diff.id) ? '✓' : '·';
    pips.appendChild(pip);
  });

  const chips = el('foundChips');
  chips.innerHTML = '';
  for (const diff of game.scene.differences) {
    if (!game.found.has(diff.id)) continue;
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = `✓ ${diff.label}`;
    chips.appendChild(chip);
  }
  if (!chips.children.length) {
    const chip = document.createElement('span');
    chip.className = 'chip empty';
    chip.textContent = 'Found differences will be named here.';
    chips.appendChild(chip);
  }

  const banner = el('banner');
  if (game.state === 'won') {
    banner.hidden = false;
    el('bannerTitle').textContent = `${'★'.repeat(game.stars())}${'☆'.repeat(3 - game.stars())} ${game.scene.name} clear!`;
    el('bannerText').textContent =
      `All ${game.scene.differences.length} found with ${formatClock(game.timeLeft)} to spare · ` +
      `${game.mistakes} wrong clicks · best streak ×${game.bestStreak} · score ${game.totalScore.toLocaleString('en-US')}`;
    el('nextBtn').textContent = game.sceneIndex < SCENES.length - 1 ? 'Next scene →' : 'Play again from Harbor Dawn';
  } else if (game.state === 'lost') {
    banner.hidden = false;
    el('bannerTitle').textContent = 'The lanterns dimmed…';
    el('bannerText').textContent = game.message;
    el('nextBtn').textContent = 'Try this scene again';
  } else {
    banner.hidden = true;
  }
}
