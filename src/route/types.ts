import type { Encounter } from "../encounter/types";
import type { Game } from "../game/types";

export interface RouteData {
  readonly id: string;
  readonly encounterRate: Readonly<Record<Game, number>>;
  readonly encounters: Readonly<Record<Game, ReadonlyArray<Encounter>>>;
  readonly waterEncounterRate: Readonly<Record<Game, number>>;
  readonly waterEncounters: Readonly<Record<Game, ReadonlyArray<Encounter>>>;
}
