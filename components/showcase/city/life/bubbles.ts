import { pinFor } from '../pins';

export type Anchor = () => { x: number; y: number } | null;

interface Bubble {
  key: string;
  element: HTMLDivElement;
  anchor: Anchor;
  until: number;
}

const LIFETIME_MS = 4200;
export const MAX_BUBBLES = 3;

/**
 * Speech bubbles in a plain HTML layer. They are moved directly each frame, so
 * a busy town never re-renders React. They ignore the pointer.
 */
export class Bubbles {
  private bubbles: Bubble[] = [];

  constructor(private layer: HTMLElement) {}

  get count() {
    return this.bubbles.length;
  }

  has(key: string) {
    return this.bubbles.some((bubble) => bubble.key === key);
  }

  /** True when another bubble already sits near this screen point. */
  crowded(x: number, y: number) {
    return this.bubbles.some((bubble) => {
      const at = bubble.anchor();
      return at && Math.abs(at.x - x) < 220 && Math.abs(at.y - y) < 70;
    });
  }

  say(key: string, text: string, anchor: Anchor, projectId?: string) {
    this.remove(key);
    while (this.bubbles.length >= MAX_BUBBLES) this.remove(this.bubbles[0].key);

    const element = document.createElement('div');
    element.className = 'city-bubble';
    const inner = document.createElement('span');
    if (projectId) {
      const dot = document.createElement('i');
      dot.style.background = pinFor(projectId).color;
      inner.append(dot);
    }
    inner.append(text);
    element.append(inner);
    this.layer.append(element);
    this.bubbles.push({ key, element, anchor, until: performance.now() + LIFETIME_MS });
    return LIFETIME_MS;
  }

  remove(key: string) {
    this.bubbles = this.bubbles.filter((bubble) => {
      if (bubble.key !== key) return true;
      bubble.element.remove();
      return false;
    });
  }

  update() {
    const now = performance.now();
    for (const bubble of [...this.bubbles]) {
      const at = bubble.anchor();
      if (now > bubble.until) {
        this.remove(bubble.key);
      } else if (at) {
        const { clientWidth, clientHeight } = this.layer;
        const visible = at.x > 0 && at.x < clientWidth && at.y > 0 && at.y < clientHeight;
        // Keep the whole bubble on screen; hide it once its speaker has left.
        const half = (bubble.element.firstElementChild as HTMLElement).offsetWidth / 2 + 8;
        const x = Math.min(Math.max(at.x, half), Math.max(half, clientWidth - half));
        bubble.element.style.visibility = visible ? 'visible' : 'hidden';
        bubble.element.style.transform = `translate(${Math.round(x)}px, ${Math.round(at.y)}px)`;
      }
    }
  }

  confetti(x: number, y: number) {
    const colors = ['#c2410c', '#1d4ed8', '#047857', '#a16207', '#be185d', '#6d28d9'];
    for (let i = 0; i < 26; i += 1) {
      const piece = document.createElement('b');
      piece.className = 'city-confetti';
      const angle = (i / 26) * Math.PI * 2;
      const reach = 40 + (i % 5) * 18;
      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--dx', `${Math.cos(angle) * reach}px`);
      piece.style.setProperty('--dy', `${Math.sin(angle) * reach - 30}px`);
      this.layer.append(piece);
      window.setTimeout(() => piece.remove(), 1100);
    }
  }

  clear() {
    this.layer.replaceChildren();
    this.bubbles = [];
  }
}
