import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';
import { games as seedGames, challenges as seedChallenges } from '@/data/games.js';

// Runtime-editable catalog. Seeded once from the static src/data/games.js module,
// then persisted to localStorage so the admin panel can mutate games/challenges.
// NOTE: player-facing list pages still read games.js directly; migrating them to
// consume this context is a follow-up (see plan).

const GAMES_KEY = 'suprex:catalog:games';
const CHALLENGES_KEY = 'suprex:catalog:challenges';

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [games, setGames] = useLocalStorage(GAMES_KEY, seedGames);
  const [challenges, setChallenges] = useLocalStorage(CHALLENGES_KEY, seedChallenges);

  const addGame = useCallback(
    (game) => setGames((prev) => [...prev, game]),
    [setGames],
  );
  const updateGame = useCallback(
    (id, patch) =>
      setGames((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g))),
    [setGames],
  );
  const removeGame = useCallback(
    (id) => setGames((prev) => prev.filter((g) => g.id !== id)),
    [setGames],
  );

  const addChallenge = useCallback(
    (challenge) => setChallenges((prev) => [...prev, challenge]),
    [setChallenges],
  );
  const updateChallenge = useCallback(
    (id, patch) =>
      setChallenges((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c))),
    [setChallenges],
  );
  const removeChallenge = useCallback(
    (id) => setChallenges((prev) => prev.filter((c) => c.id !== id)),
    [setChallenges],
  );

  const value = useMemo(
    () => ({
      games,
      challenges,
      addGame,
      updateGame,
      removeGame,
      addChallenge,
      updateChallenge,
      removeChallenge,
    }),
    [
      games,
      challenges,
      addGame,
      updateGame,
      removeGame,
      addChallenge,
      updateChallenge,
      removeChallenge,
    ],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used inside <CatalogProvider>');
  return ctx;
}
