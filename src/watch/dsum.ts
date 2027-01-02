import type { DSumArea } from "./types";

const AREA_FRAMES = [51, 51, 39, 25, 25, 25, 13, 13, 11, 3] as const;

export const DSUM_AREAS: ReadonlyArray<DSumArea> = AREA_FRAMES.map((frames, index) => ({
  label: String(index + 1),
  frames,
  radians: (2 * Math.PI * frames) / 256,
}));

// Best fit to measured DSum (Red v1.1), not the raw cycle lengths: pressing when the screen turns
// black is about 2 seconds after the slot is decided, and the field cycle varies between battles.
export const FIELD_CYCLE_SEC = 6.35;
export const BATTLE_CYCLE_SEC = 12.9;
// The slot is decided before the screen turns black. In Yellow the field turns the same way as the
// battle, so nothing cancels that delay (measured over 981 battles on Yellow v1.3).
export const YELLOW_HEAD_START_SEC = 1.1;

export const BATTLE_TIMEOUT_MS = 300_000;
