import { useEffect } from 'react';
import { Heart, X } from 'lucide-react';
import { PROVIDERS, GAME_TYPES } from '@/data/games.js';

const STATUS_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'popular', label: 'Popular' },
  { id: 'new', label: 'New' },
  { id: 'trending', label: 'Trending' },
];

function toggleInArray(arr, value) {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

function Section({ title, children }) {
  return (
    <div className="border-b border-line py-5">
      <h3 className="mb-3 text-sm font-semibold text-text">{title}</h3>
      {children}
    </div>
  );
}

function CheckRow({ checked, onChange, children }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-text-muted hover:text-text">
      <span
        className={`grid size-[18px] place-items-center rounded border transition-colors ${
          checked ? 'border-accent bg-accent text-white' : 'border-line bg-bg-chip'
        }`}
      >
        {checked && (
          <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M3 8.5 6.5 12 13 4.5" />
          </svg>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span className="capitalize">{children}</span>
    </label>
  );
}

export default function FiltersPanel({ open, onClose, filters, setFilters, onClear, resultCount }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const patch = (p) => setFilters((f) => ({ ...f, ...p }));

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* panel */}
      <aside
        role="dialog"
        aria-label="Filters"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[380px] flex-col bg-bg-surface shadow-card transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold text-text">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="grid size-9 place-items-center rounded-lg text-text-muted hover:bg-bg-chip hover:text-text"
          >
            <X size={18} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5">
          <Section title="Show">
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => patch({ status: o.id })}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    filters.status === o.id ? 'bg-accent text-white' : 'bg-bg-chip text-text-muted hover:text-text'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </Section>

          <Section title="Game type">
            <div className="grid grid-cols-2 gap-x-4">
              {GAME_TYPES.map((g) => (
                <CheckRow
                  key={g}
                  checked={filters.gameTypes.includes(g)}
                  onChange={() => patch({ gameTypes: toggleInArray(filters.gameTypes, g) })}
                >
                  {g.replace('-', ' ')}
                </CheckRow>
              ))}
            </div>
          </Section>

          <Section title="Provider">
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              {PROVIDERS.map((p) => (
                <CheckRow
                  key={p}
                  checked={filters.providers.includes(p)}
                  onChange={() => patch({ providers: toggleInArray(filters.providers, p) })}
                >
                  {p}
                </CheckRow>
              ))}
            </div>
          </Section>

          <Section title={`Minimum RTP — ${filters.rtpMin > 0 ? `${filters.rtpMin}%` : 'Any'}`}>
            <input
              type="range"
              min="90"
              max="99"
              step="0.5"
              value={filters.rtpMin || 90}
              onChange={(e) => {
                const v = Number(e.target.value);
                patch({ rtpMin: v <= 90 ? 0 : v });
              }}
              className="w-full accent-accent"
              aria-label="Minimum RTP"
            />
            <div className="mt-1 flex justify-between text-[11px] text-text-dim">
              <span>Any</span>
              <span>99%</span>
            </div>
          </Section>

          <Section title="Favorites">
            <label className="flex cursor-pointer items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-text-muted">
                <Heart size={15} /> Only show my favorites
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={filters.favoritesOnly}
                onClick={() => patch({ favoritesOnly: !filters.favoritesOnly })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  filters.favoritesOnly ? 'bg-accent' : 'border border-line bg-bg-chip'
                }`}
              >
                <span
                  className={`inline-block size-4 rounded-full bg-white transition-transform ${
                    filters.favoritesOnly ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </label>
          </Section>
        </div>

        <footer className="flex items-center gap-3 border-t border-line px-5 py-4">
          <button
            type="button"
            onClick={onClear}
            className="h-11 flex-1 rounded-lg border border-line bg-bg-chip text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-11 flex-1 rounded-lg bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Show {resultCount} games
          </button>
        </footer>
      </aside>
    </div>
  );
}
