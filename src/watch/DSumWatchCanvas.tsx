import { useEffect, useRef } from "react";
import { drawDSumWatch } from "./dsumClock";
import type { Game } from "../game/types";
import type { WatchPalette, WatchState } from "./types";

interface DSumWatchCanvasProps {
  readonly game: Game;
  readonly palette: WatchPalette;
  readonly state: WatchState;
}

export function DSumWatchCanvas({ game, palette, state }: DSumWatchCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

  return <canvas aria-label="DSum Watch" className="dsum-watch-canvas" ref={canvasRef} />;
}
