import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';

/**
 * Social casino currency modes. Mirrors the two header balance chips:
 *  - social → D1 Chips (gold) — play for fun
 *  - sweeps → Sweep Coins (red) — redeemable / win prizes
 */
export const GAME_MODES = {
  social: {
    id: 'social',
    label: 'Social Casino',
    short: 'SOCIAL CASINO',
    currency: 'D1 Chips',
    tagline: 'Play for fun',
  },
  sweeps: {
    id: 'sweeps',
    label: 'Sweepstakes',
    short: 'SWEEPSTAKES',
    currency: 'Sweep Coins',
    tagline: 'Win prizes',
  },
};

const GameModeContext = createContext(null);

export function GameModeProvider({ children }) {
  const [mode, setMode] = useLocalStorage('SUPREX:gameMode', 'social');

  const value = useMemo(
    () => ({
      mode,
      setMode,
      modeInfo: GAME_MODES[mode] ?? GAME_MODES.social,
      isSweeps: mode === 'sweeps',
    }),
    [mode, setMode],
  );

  return <GameModeContext.Provider value={value}>{children}</GameModeContext.Provider>;
}

export function useGameMode() {
  const ctx = useContext(GameModeContext);
  if (!ctx) throw new Error('useGameMode must be used within GameModeProvider');
  return ctx;
}
