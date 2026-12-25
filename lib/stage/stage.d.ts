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
  /** True while the hero is at night, so the page can turn its text to paper. */
  onDark(dark: boolean): void;
  /** Driving: the car braked by itself, knocked a cone over from behind, or the mode ended. */
  onDrive(event: 'braked' | 'knocked' | 'end'): void;
  onLost(): void;
}

export interface StageHandle {
  rooms(list: { room: string; top: number; height: number }[], heroLength: number): void;
  /** The [top, bottom] in px that the text below or beside a model leaves, and that text's left: 'hero', each room, 'page'. */
  space(free: Record<string, number[]>): void;
  scroll(y: number): void;
  view(id: StagedId | 'home', cut?: boolean): void;
  apart(amount: number): void;
  down(e: PointerEvent): void;
  move(e: PointerEvent): void;
  up(e?: PointerEvent): void;
  leave(): void;
  /** Starts "Drive it" (false if the hero cannot be driven now); null stops it. */
  drive(text: (() => { left: number; top: number; bottom: number }) | null): boolean;
  keys(throttle: number, steer: number): void;
  tap(e: MouseEvent): boolean;
  drop(): void;
  lights(on: boolean): void;
  motion(reduced: boolean): void;
  destroy(): void;
}

export function createStage(o: StageOptions): StageHandle;
