import { Button, Label, Stack } from "@primer/react";
import { Card, KeybindingHint } from "@primer/react/experimental";

import { getTranslation } from "../i18n/i18n";
import type { Game } from "../game/types";
import type { Language } from "../i18n/types";
import type { WatchPalette, WatchState } from "./types";
import { DSumWatchCanvas } from "./DSumWatchCanvas";

function SpaceHint() {
  return <KeybindingHint className="space-hint" keys="Space" format="full" size="small" />;
}

interface DSumWatchPanelProps {
  readonly game: Game;
  readonly language: Language;
  readonly state: WatchState;
  readonly onToggle: () => void;
  readonly palette: WatchPalette;
}

export function DSumWatchPanel({ game, language, state, onToggle, palette }: DSumWatchPanelProps) {
  const isBattle = state.phase === "battle";

  return (
    <Card
      as="section"
      className="watch-panel"
      aria-label="DSum Watch"
      borderRadius="medium"
      padding="none"
    >
      <Stack padding="normal">
        <Stack as="header" direction="horizontal" align="center" justify="space-between">
          <Label variant={isBattle ? "attention" : "secondary"}>
            {getTranslation(language, isBattle ? "watch.battle" : "watch.field")}
          </Label>
          <Button onClick={onToggle} size="small" trailingVisual={SpaceHint}>
            {getTranslation(language, isBattle ? "watch.toggleToField" : "watch.toggleToBattle")}
          </Button>
        </Stack>
        <DSumWatchCanvas game={game} language={language} palette={palette} state={state} />
      </Stack>
    </Card>
  );
}
