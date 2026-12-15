// Mouse and keyboard hunting. Click either picture; or move the lantern
// crosshair with the arrow keys (Tab swaps picture) and press Enter.
import { PANEL_W, PANEL_H } from './drawing-helpers.js';

export function attachInput(canvases, cursor, handlers) {
  canvases.forEach((canvas, panel) => {
    canvas.addEventListener('pointerdown', (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * PANEL_W;
      const y = ((event.clientY - rect.top) / rect.height) * PANEL_H;
      cursor.panel = panel;
      cursor.x = x;
      cursor.y = y;
      cursor.visible = false;
      handlers.guess(x, y, panel);
    });
    canvas.addEventListener('pointermove', (event) => {
      const rect = canvas.getBoundingClientRect();
      cursor.panel = panel;
      cursor.x = ((event.clientX - rect.left) / rect.width) * PANEL_W;
      cursor.y = ((event.clientY - rect.top) / rect.height) * PANEL_H;
    });
  });

  window.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 6 : 20;
    switch (event.key) {
      case 'ArrowLeft': cursor.x = Math.max(8, cursor.x - step); cursor.visible = true; event.preventDefault(); break;
      case 'ArrowRight': cursor.x = Math.min(PANEL_W - 8, cursor.x + step); cursor.visible = true; event.preventDefault(); break;
      case 'ArrowUp': cursor.y = Math.max(8, cursor.y - step); cursor.visible = true; event.preventDefault(); break;
      case 'ArrowDown': cursor.y = Math.min(PANEL_H - 8, cursor.y + step); cursor.visible = true; event.preventDefault(); break;
      case 'Tab':
        cursor.panel = cursor.panel === 0 ? 1 : 0;
        cursor.visible = true;
        event.preventDefault();
        break;
      case 'Enter':
      case ' ':
        if (event.target === document.body) {
          cursor.visible = true;
          handlers.guess(cursor.x, cursor.y, cursor.panel);
          event.preventDefault();
        }
        break;
      case 'h': case 'H': handlers.hint(); break;
      case 'r': case 'R': handlers.restart(); break;
      case 'm': case 'M': handlers.mute(); break;
      case '1': case '2': case '3': case '4':
        handlers.pickScene(Number(event.key) - 1);
        break;
      default: break;
    }
  });
}
