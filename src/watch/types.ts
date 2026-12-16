import type { Game } from "../game/types";

export type WatchPhase = "battle" | "afterBattle";

export interface WatchState {
  readonly phase: WatchPhase;
  readonly startTime: number;
  readonly battleEndTime: number;
}

export interface WatchConfig {
  readonly cycleSec: number;
  readonly label: string;
}

export interface WatchPalette {
  readonly active: string;
  readonly activeFill: string;
  readonly inactive: string;
}

export interface DSumArea {
  readonly label: string;
  readonly frames: number;
  readonly radians: number;
}

export interface DrawWatchInput {
  readonly canvas: HTMLCanvasElement;
  readonly config: WatchConfig;
  readonly game: Game;
  readonly palette: WatchPalette;
  readonly state: WatchState;
  readonly now: number;
}

export interface RingAngles {
  readonly inner: number;
  readonly outer: number | null;
}
