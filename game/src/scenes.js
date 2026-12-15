// The four Twin Lanterns scenes, easiest first. Each scene is a painter plus
// its ten differences; the right panel is the same painter with `alt` on.
import { paintHarbor, harborDifferences } from './scene-harbor.js';
import { paintMarket, marketDifferences } from './scene-market.js';
import { paintGarden, gardenDifferences } from './scene-garden.js';
import { paintCabin, cabinDifferences } from './scene-cabin.js';

export const SCENES = [
  {
    id: 'harbor-dawn',
    name: 'Harbor Dawn',
    difficulty: 'Warm-up',
    seconds: 180,
    blurb: 'Gulls, lanterns and one very patient dock cat.',
    paint: paintHarbor,
    differences: harborDifferences,
  },
  {
    id: 'night-market',
    name: 'Night Market',
    difficulty: 'Easy',
    seconds: 170,
    blurb: 'Tea, noodles, spices — and a sign that lies.',
    paint: paintMarket,
    differences: marketDifferences,
  },
  {
    id: 'garden-tea',
    name: 'Garden Tea',
    difficulty: 'Tricky',
    seconds: 160,
    blurb: 'A cottage garden where small things wander off.',
    paint: paintGarden,
    differences: gardenDifferences,
  },
  {
    id: 'cabin-dusk',
    name: 'Cabin Dusk',
    difficulty: 'Hard',
    seconds: 150,
    blurb: 'Dusk hides quiet changes. Watch the owl.',
    paint: paintCabin,
    differences: cabinDifferences,
  },
];
