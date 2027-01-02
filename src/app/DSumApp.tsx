import { Heading, Link, Stack, Text } from "@primer/react";
import { useEffect, useState } from "react";

import { GAME_ACCENTS } from "../game/accents";
import { getRouteData, getRouteEncounterState } from "../route/localRoutes";
import { useDSumWatches } from "../watch/useDSumWatches";
import {
  getInitialLanguage,
  getLocalizedDataGame,
  getRouteName,
  getTranslation,
} from "../i18n/i18n";
import type { EncounterMode } from "../encounter/types";
import type { Game } from "../game/types";
import type { Language } from "../i18n/types";
import type { SelectionConfig } from "../settings/types";
import { resolveEncounterMode } from "../encounter/encounterMode";
import { DSumWatchPanel } from "../watch/DSumWatchPanel";
import { EncounterSlots } from "../encounter/EncounterSlots";
import { SettingsPanel } from "../settings/SettingsPanel";

const DEFAULT_SELECTION: SelectionConfig = { game: "RED", routeId: "ROUTE_1" };

export function DSumApp() {
  const { state, toggle } = useDSumWatches();
  const [preferredEncounterMode, setPreferredEncounterMode] = useState<EncounterMode>("ground");
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selection, setSelection] = useState<SelectionConfig>(DEFAULT_SELECTION);
  const setGame = (game: Game) => setSelection((current) => ({ ...current, game }));
  const setRouteId = (routeId: string) => setSelection((current) => ({ ...current, routeId }));
  const handleLanguageChange = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    if (nextLanguage === "en" && selection.game === "GREEN") {
      setGame("BLUE");
    }
  };
  const selectedRouteData = getRouteData(selection.routeId);
  const localizedDataGame = getLocalizedDataGame(selection.game, language);
  const resolvedEncounterMode = resolveEncounterMode(
    preferredEncounterMode,
    getRouteEncounterState(selectedRouteData, localizedDataGame),
  );
  const watchPalette = GAME_ACCENTS[selection.game];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <Stack as="main" className="dsum-shell" padding="normal">
      <header>
        <div>
          <Heading as="h1">DSum Watch</Heading>
          <Text as="p" className="app-credit" size="small">
            {getTranslation(language, "app.credit.before")}
            <Link href="https://x.com/zunow150poke" rel="noreferrer" target="_blank">
              ずのう
            </Link>
            {getTranslation(language, "app.credit.after")}
          </Text>
        </div>
      </header>

      <SettingsPanel
        language={language}
        onGameChange={setGame}
        onLanguageChange={handleLanguageChange}
        onRouteChange={setRouteId}
        selection={selection}
      />

      <EncounterSlots
        game={localizedDataGame}
        language={language}
        mode={resolvedEncounterMode}
        onModeChange={setPreferredEncounterMode}
        route={selectedRouteData}
        routeName={getRouteName(selectedRouteData.id, language)}
      />

      <div className="watch-grid">
        <DSumWatchPanel
          game={selection.game}
          language={language}
          onToggle={toggle}
          palette={watchPalette}
          state={state}
        />
      </div>
    </Stack>
  );
}
