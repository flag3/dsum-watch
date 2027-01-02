import { describe, expect, it } from "vitest";
import {
  applyBattleTimeout,
  createInitialWatchState,
  getCycleSec,
  getRingAngles,
  toggleWatchState,
} from "./dsumClock";

describe("dsumClock", () => {
  it("creates a field state", () => {
    expect(createInitialWatchState(1000)).toEqual({
      phase: "afterBattle",
      startTime: 1000,
      battleEndTime: 1000,
    });
  });

  it("toggles between battle and after-battle states immutably", () => {
    const battle = toggleWatchState(createInitialWatchState(1000), 1000);
    const afterBattle = toggleWatchState(battle, 2000);

    expect(afterBattle).toEqual({
      phase: "afterBattle",
      startTime: 1000,
      battleEndTime: 2000,
    });
    expect(toggleWatchState(afterBattle, 3000)).toEqual({
      phase: "battle",
      startTime: 3000,
      battleEndTime: 3000,
    });
    expect(battle.phase).toBe("battle");
  });

  it("forces battle state to after-battle after five minutes", () => {
    const state = toggleWatchState(createInitialWatchState(0), 0);

    expect(applyBattleTimeout(state, 300_001)).toMatchObject({
      phase: "afterBattle",
      battleEndTime: 300_001,
    });
  });

  it("keeps outer ring hidden during battle and visible after battle", () => {
    const battle = toggleWatchState(createInitialWatchState(0), 0);
    const afterBattle = toggleWatchState(battle, 1000);

    expect(getRingAngles(battle, 1000).outer).toBeNull();
    expect(getRingAngles(afterBattle, 2000).outer).toEqual(expect.any(Number));
  });

  it("reverses the field ring direction for Pikachu version", () => {
    const battle = toggleWatchState(createInitialWatchState(0), 0);
    const afterBattle = toggleWatchState(battle, 1000);
    const redOuter = getRingAngles(afterBattle, 2000, "RED").outer;
    const yellowOuter = getRingAngles(afterBattle, 2000, "YELLOW").outer;

    expect(redOuter).toEqual(expect.any(Number));
    expect(yellowOuter).toEqual(expect.any(Number));
    if (redOuter === null || yellowOuter === null) {
      throw new Error("Field rings should be visible after battle.");
    }
    expect(yellowOuter).toBeGreaterThan(redOuter);
  });

  it("turns the field ring backwards once every 6.35 seconds", () => {
    const field = createInitialWatchState(0);

    expect(getRingAngles(field, 0, "RED").outer).toBeCloseTo(-Math.PI / 2);
    expect(getRingAngles(field, 6350, "RED").outer).toBeCloseTo(-Math.PI / 2 - 2 * Math.PI);
  });

  it("turns the battle ring forwards once every 12.9 seconds", () => {
    const battle = toggleWatchState(createInitialWatchState(0), 0);

    expect(getRingAngles(battle, 12_900, "RED").inner).toBeCloseTo(-Math.PI / 2 + 2 * Math.PI);
  });

  it("keeps the battle rotation after returning to the field", () => {
    const battle = toggleWatchState(createInitialWatchState(0), 0);
    const field = toggleWatchState(battle, 6450);

    expect(getRingAngles(field, 6450, "RED").inner).toBeCloseTo(Math.PI / 2);
    expect(getRingAngles(field, 6450 + 3175, "RED").outer).toBeCloseTo(-Math.PI / 2);
  });

  it("uses the 12.9 second cycle with a 1.1 second head start in Pikachu version", () => {
    const battle = toggleWatchState(createInitialWatchState(0), 0);
    const field = toggleWatchState(battle, 3000);

    expect(getRingAngles(battle, 6450 - 1100, "YELLOW").inner).toBeCloseTo(Math.PI / 2);
    expect(getRingAngles(field, 3000, "YELLOW").inner).toBeCloseTo(
      -Math.PI / 2 + (2 * Math.PI * (3000 + 1100)) / 12_900,
    );
    expect(getRingAngles(field, 6450 - 1100, "YELLOW").outer).toBeCloseTo(Math.PI / 2);
  });

  it("gives no head start in the other versions", () => {
    const battle = toggleWatchState(createInitialWatchState(0), 0);

    for (const game of ["RED", "GREEN", "BLUE"] as const) {
      expect(getRingAngles(battle, 0, game).inner).toBeCloseTo(-Math.PI / 2);
    }
  });

  it("returns the cycle for the current phase and version", () => {
    expect(getCycleSec("RED", "afterBattle")).toBe(6.35);
    expect(getCycleSec("RED", "battle")).toBe(12.9);
    expect(getCycleSec("YELLOW", "afterBattle")).toBe(12.9);
    expect(getCycleSec("YELLOW", "battle")).toBe(12.9);
  });
});
