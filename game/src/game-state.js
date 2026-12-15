// Twin Lanterns rules: guessing, streaks, hints, the clock and star ratings.
// Rendering and DOM live elsewhere; this file only decides what a click means.
import { SCENES } from './scenes.js';

export const HINTS_PER_SCENE = 3;
export const WRONG_PENALTY_SECONDS = 5;

export class SpotGame {
  constructor() {
    this.sceneIndex = 0;
    this.totalScore = 0;
    this.bestStars = SCENES.map(() => 0);
    this.startScene(0);
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  get remain() {
    return this.scene.differences.length - this.found.size;
  }

  get complete() {
    return this.remain === 0;
  }

  startScene(index) {
    this.totalScore -= this.sceneScore || 0;
    this.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    this.found = new Set();
    this.mistakes = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.hintsLeft = HINTS_PER_SCENE;
    this.hintsUsed = 0;
    this.timeLeft = this.scene.seconds;
    this.sceneScore = 0;
    this.state = 'playing'; // playing | won | lost
    this.message = `${this.scene.name}: find ${this.scene.differences.length} differences.`;
    this.lastFound = null;
    this.hintTarget = null;
    this.hintUntil = 0;
  }

  // Returns {kind: 'found'|'wrong'|'already'|'over', difference?}.
  guess(x, y) {
    if (this.state !== 'playing') return { kind: 'over' };
    let nearest = null;
    let nearestDist = Infinity;
    for (const diff of this.scene.differences) {
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist < nearestDist) {
        nearest = diff;
        nearestDist = dist;
      }
    }
    if (nearest && nearestDist <= Math.max(nearest.r, 30)) {
      if (this.found.has(nearest.id)) {
        this.message = 'Already ringed — keep hunting.';
        return { kind: 'already', difference: nearest };
      }
      this.found.add(nearest.id);
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const points = 100 + (this.streak - 1) * 25;
      this.sceneScore += points;
      this.totalScore += points;
      this.lastFound = nearest;
      if (this.hintTarget && this.hintTarget.id === nearest.id) this.hintTarget = null;
      this.message = `${nearest.label}. +${points} — ${this.remain} to find.`;
      if (this.complete) this.finishWin();
      return { kind: 'found', difference: nearest, points };
    }
    this.mistakes += 1;
    this.streak = 0;
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_PENALTY_SECONDS);
    this.message = `Not there. −${WRONG_PENALTY_SECONDS}s — ${this.remain} still hiding.`;
    if (this.timeLeft <= 0) this.finishLose();
    return { kind: 'wrong' };
  }

  useHint(now) {
    if (this.state !== 'playing' || this.hintsLeft <= 0) return null;
    const hiding = this.scene.differences.filter((d) => !this.found.has(d.id));
    if (!hiding.length) return null;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.sceneScore = Math.max(0, this.sceneScore - 50);
    this.totalScore = Math.max(0, this.totalScore - 50);
    this.hintTarget = hiding[Math.floor(Math.random() * hiding.length)];
    this.hintUntil = now + 2600;
    this.message = 'The lantern glows near something different…';
    return this.hintTarget;
  }

  tick(dtSeconds) {
    if (this.state !== 'playing') return;
    this.timeLeft -= dtSeconds;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.finishLose();
    }
  }

  stars() {
    const slips = this.mistakes + this.hintsUsed;
    if (slips <= 1) return 3;
    if (slips <= 4) return 2;
    return 1;
  }

  finishWin() {
    this.state = 'won';
    const timeBonus = Math.round(this.timeLeft) * 2;
    this.sceneScore += timeBonus;
    this.totalScore += timeBonus;
    this.bestStars[this.sceneIndex] = Math.max(this.bestStars[this.sceneIndex], this.stars());
    this.message = `Scene clear! Time bonus +${timeBonus}.`;
  }

  finishLose() {
    if (this.state !== 'playing') return;
    this.state = 'lost';
    this.message = `Time's up — ${this.remain} difference${this.remain === 1 ? '' : 's'} stayed hidden.`;
  }
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}
