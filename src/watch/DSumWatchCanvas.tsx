import { useEffect, useRef } from "react";
import { formatSeconds } from "../i18n/i18n";
import { drawDSumWatch, getCycleSec } from "./dsumClock";
import type { Game } from "../game/types";
import type { Language } from "../i18n/types";
import type { WatchPalette, WatchState } from "./types";

interface DSumWatchCanvasProps {
  readonly game: Game;
  readonly language: Language;
  readonly palette: WatchPalette;
  readonly state: WatchState;
}

export function DSumWatchCanvas({ game, language, palette, state }: DSumWatchCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const label = getCycleSec(game, state.phase).toFixed(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let frameId = 0;

    const tick = () => {
      drawDSumWatch({
        canvas,
        game,
        palette,
        state,
        now: Date.now(),
      });
      frameId = window.requestAnimationFrame(tick);
    };

    tick();

    return () => window.cancelAnimationFrame(frameId);
  }, [game, palette, state]);

  return (
    <canvas
      aria-label={`${formatSeconds(label, language)} DSum Watch`}
      className="dsum-watch-canvas"
      ref={canvasRef}
    />
  );
}
