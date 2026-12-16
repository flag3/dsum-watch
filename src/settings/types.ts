import type { Game } from "../game/types";

export interface SelectionConfig {
  readonly game: Game;
  readonly routeId: string;
}
