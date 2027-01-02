import type { DSumArea } from "./types";

const AREA_FRAMES = [51, 51, 39, 25, 25, 25, 13, 13, 11, 3] as const;

export const DSUM_AREAS: ReadonlyArray<DSumArea> = AREA_FRAMES.map((frames, index) => ({
  label: String(index + 1),
  frames,
  radians: (2 * Math.PI * frames) / 256,
}));

// Measured per DSum cycle; the battle cycle is not exactly twice the field cycle.
export const FIELD_CYCLE_SEC = 6.2;
export const BATTLE_CYCLE_SEC = 13;

export const BATTLE_TIMEOUT_MS = 300_000;
