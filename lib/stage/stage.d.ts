/* Types for stage.js, the 3D stage behind the portfolio.
   The numbers inside the stage are tuned by eye against the approved design. */
import type { StagedId } from '@/lib/work';

export interface StageOptions {
  canvas: HTMLCanvasElement;
  stage: HTMLElement;
  tags: HTMLElement;
  reduced: boolean;
  quiet: boolean;
  /** Resolved font-family lists for canvas text. */
  fonts: { big: string; text: string };
  textures: Record<string, { src: string; aspect: number; top?: boolean }>;
  onTop(room: StagedId, past: 'calm' | 'busy' | 'past'): void;
  onLost(): void;
}

export interface StageHandle {
  rooms(list: { room: string; top: number; height: number }[], heroLength: number): void;
  scroll(y: number): void;
  view(id: StagedId | 'home', cut?: boolean): void;
  apart(amount: number): void;
  down(e: PointerEvent): void;
  move(e: PointerEvent): void;
  up(): void;
  leave(): void;
  tap(e: MouseEvent): boolean;
  drop(): void;
  motion(reduced: boolean): void;
  destroy(): void;
}

export function createStage(o: StageOptions): StageHandle;
