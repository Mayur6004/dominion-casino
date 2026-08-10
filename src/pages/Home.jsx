import { useEffect, useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import PromoBanner from '@/components/features/home/PromoBanner.jsx';
import HomeTabs from '@/components/features/home/HomeTabs.jsx';
import CarouselSection from '@/components/features/home/CarouselSection.jsx';
import GameCard from '@/components/features/home/GameCard.jsx';
import GameGrid, { GameGridSkeleton } from '@/components/features/home/GameGrid.jsx';
import FiltersPanel from '@/components/features/home/FiltersPanel.jsx';
import ChallengeCard from '@/components/features/home/ChallengeCard.jsx';
import ProviderStrip from '@/components/features/home/ProviderStrip.jsx';
import LockedSection from '@/components/features/home/LockedSection.jsx';
import GameDetailModal from '@/components/features/home/GameDetailModal.jsx';
import { games, challenges, getGamesByTag, getGamesByCategory, CATEGORIES } from '@/data/games.js';
import { useSearch } from '@/context/SearchContext.jsx';
import { useLibrary } from '@/context/LibraryContext.jsx';

const SECTIONS = [
  { key: 'originals', title: 'Div 1 Originals', tag: 'originals' },
  { key: 'trending', title: 'Trending Games', tag: 'trending' },
];

const POST_CHALLENGE_SECTIONS = [
  { key: 'high-vol', title: 'High Volatility', tag: 'high-volatility' },
  { key: 'top-picks', title: 'Top Picks for CasinoKing', tag: 'top-picks' },
  { key: 'late-night', title: 'Late Night Chill', tag: 'late-night' },
];

const SORTS = [
  { id: 'popular', label: 'Popular' },
  { id: 'new', label: 'Newest' },
  { id: 'rtp', label: 'Highest RTP' },
  { id: 'az', label: 'A–Z' },
];

const DEFAULT_FILTERS = {
  status: 'all', // all | popular | new | trending
  gameTypes: [],
  providers: [],
  rtpMin: 0,
  favoritesOnly: false,
};

function countActiveFilters(f) {
  return (
    (f.status !== 'all' ? 1 : 0) +
    f.gameTypes.length +
    f.providers.length +
    (f.rtpMin > 0 ? 1 : 0) +
    (f.favoritesOnly ? 1 : 0)
  );
}

function applyStatus(list, status) {
  switch (status) {
    case 'popular':
      return list.filter((g) => g.rating >= 4.5 || g.tags.includes('top-picks'));
    case 'new':
      return list.filter((g) => g.isNew || g.tags.includes('new-releases'));
    case 'trending':
      return list.filter((g) => g.tags.includes('trending'));
    default:
      return list;
  }
}

function sortGames(list, sort) {
  const arr = [...list];
  switch (sort) {
    case 'new':
      return arr.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.rating - a.rating);
    case 'rtp':
      return arr.sort((a, b) => (b.rtp || 0) - (a.rtp || 0));
    case 'az':
      return arr.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return arr.sort((a, b) => b.rating - a.rating);
  }
}

export default function Home() {
  const { query, setQuery } = useSearch();
  const { wishlist } = useLibrary();
  const [selectedGame, setSelectedGame] = useState(null);
  const [tab, setTab] = useState('home');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState('popular');
  const [loading, setLoading] = useState(false);

  const q = query.trim().toLowerCase();
  const activeFilterCount = countActiveFilters(filters);
  const gridMode = tab !== 'home' || q.length > 0 || activeFilterCount > 0;

  // Build the contextual result set: tab → search → filters → sort.
  const results = useMemo(() => {
    let list = getGamesByCategory(tab);
    if (q) {
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.genre.toLowerCase().includes(q) ||
          g.provider.toLowerCase().includes(q),
      );
    }
    list = applyStatus(list, filters.status);
    if (filters.gameTypes.length) list = list.filter((g) => filters.gameTypes.includes(g.genre));
    if (filters.providers.length) list = list.filter((g) => filters.providers.includes(g.provider));
    if (filters.rtpMin > 0) list = list.filter((g) => (g.rtp || 0) >= filters.rtpMin);
    if (filters.favoritesOnly) list = list.filter((g) => wishlist.includes(g.id));
    return sortGames(list, sort);
  }, [tab, q, filters, sort, wishlist]);

  // Simulate per-tab data loading with skeletons.
  useEffect(() => {
    if (!gridMode) return undefined;
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(t);
  }, [tab, q, filters, sort, gridMode]);

  const clearFilters = () => setFilters(DEFAULT_FILTERS);
  const tabLabel = CATEGORIES.find((c) => c.id === tab)?.label || 'All games';
  const continueGames = useMemo(() => games.slice(0, 10), []);

  return (
    <div className="space-y-10">
      <PromoBanner onPlay={() => setSelectedGame(games[0])} />

      <div className="sticky top-[68px] z-20 -mx-4 bg-bg/80 px-4 py-2 backdrop-blur md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <HomeTabs
          value={tab}
          onChange={setTab}
          onFiltersClick={() => setFiltersOpen(true)}
          filterCount={activeFilterCount}
        />
      </div>

      {gridMode ? (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="section-title">{q ? `Results for “${query.trim()}”` : tabLabel}</h2>
              <p className="mt-1 text-sm text-text-muted">
                {loading
                  ? 'Loading games…'
                  : `${results.length} game${results.length === 1 ? '' : 's'}`}
                {!loading && tab !== 'home' && ` in ${tabLabel}`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-text-muted" htmlFor="sort-games">
                Sort
              </label>
              <select
                id="sort-games"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort games"
                className="h-9 cursor-pointer rounded-lg border border-line bg-bg-chip px-3 text-sm text-text outline-none focus:ring-1 focus:ring-accent"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-bg-elevated">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <GameGridSkeleton count={12} />
          ) : results.length > 0 ? (
            <GameGrid games={results} onPlay={setSelectedGame} />
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-card border border-line bg-bg-card px-6 py-16 text-center">
              <div className="grid size-14 place-items-center rounded-full bg-bg-chip">
                <SearchX size={26} className="text-text-muted" />
              </div>
              <div>
                <p className="text-base font-semibold text-text">No games found</p>
                <p className="mt-1 text-sm text-text-muted">
                  {q
                    ? `Nothing matches “${query.trim()}”${tab !== 'home' ? ` in ${tabLabel}` : ''}.`
                    : `No games match your filters${tab !== 'home' ? ` in ${tabLabel}` : ''}.`}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {q && tab !== 'home' && (
                  <button
                    type="button"
                    onClick={() => setTab('home')}
                    className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
                  >
                    Search all games
                  </button>
                )}
                {q && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="rounded-lg border border-line bg-bg-chip px-4 py-2 text-sm font-semibold text-text hover:bg-bg-elevated"
                  >
                    Clear search
                  </button>
                )}
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-lg border border-line bg-bg-chip px-4 py-2 text-sm font-semibold text-text hover:bg-bg-elevated"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      ) : (
        <>
          {SECTIONS.map((s) => {
            const list = getGamesByTag(s.tag).concat(games).slice(0, 10);
            return (
              <CarouselSection key={s.key} title={s.title} onViewAll={() => setTab('home')}>
                {list.map((g, i) => (
                  <GameCard key={`${s.key}-${g.id}-${i}`} game={g} onPlay={setSelectedGame} className="snap-start" />
                ))}
              </CarouselSection>
            );
          })}

          <CarouselSection title="Continue Where You Left Off">
            {continueGames.map((g, i) => (
              <GameCard key={`cont-${g.id}-${i}`} game={g} caption={g.lastPlayed} onPlay={setSelectedGame} className="snap-start" />
            ))}
          </CarouselSection>

          <CarouselSection title="Active Challenges">
            {challenges.map((c) => (
              <ChallengeCard
                key={c.id}
                challenge={c}
                onPlay={() => {
                  const g = games.find((x) => x.title === c.title) || games[0];
                  setSelectedGame(g);
                }}
              />
            ))}
          </CarouselSection>

          {POST_CHALLENGE_SECTIONS.map((s) => {
            const list = getGamesByTag(s.tag).concat(games).slice(0, 10);
            return (
              <CarouselSection key={s.key} title={s.title}>
                {list.map((g, i) => (
                  <GameCard key={`${s.key}-${g.id}-${i}`} game={g} onPlay={setSelectedGame} className="snap-start" />
                ))}
              </CarouselSection>
            );
          })}

          <ProviderStrip />
          <LockedSection title="High Rollers Hideaway" games={games.slice(0, 8)} />
        </>
      )}

      <FiltersPanel
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        filters={filters}
        setFilters={setFilters}
        onClear={clearFilters}
        resultCount={results.length}
      />

      <GameDetailModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
}
