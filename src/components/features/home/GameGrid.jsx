import { Heart, Play, Star, Trophy, Users, Zap } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';

const GRID = 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';

function MetaBadges({ game }) {
  if (game.category === 'live-dealers') {
    return (
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-promo-red/15 px-2 py-0.5 font-semibold text-promo-red">
          <span className="size-1.5 animate-pulse rounded-full bg-promo-red" /> LIVE
        </span>
        <span className="inline-flex items-center gap-1 text-text-muted">
          <Users size={12} /> {game.players?.toLocaleString()}
        </span>
        {game.dealer && <span className="text-text-dim">· {game.dealer}</span>}
      </div>
    );
  }
  if (game.category === 'slots') {
    return (
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-text-muted">
        <span className="rounded-full bg-bg-chip px-2 py-0.5 font-medium">RTP {game.rtp}%</span>
        {game.jackpot && (
          <span className="inline-flex items-center gap-1 font-semibold text-gold">
            <Trophy size={12} /> Jackpot
          </span>
        )}
      </div>
    );
  }
  return (
    <div className="mt-2 flex items-center gap-2 text-[11px] text-text-muted">
      <span className="inline-flex items-center gap-1">
        <Star size={12} className="text-gold" fill="currentColor" /> {game.rating}
      </span>
      <span className="capitalize text-text-dim">· {game.genre.replace('-', ' ')}</span>
    </div>
  );
}

function GameGridCard({ game, onPlay }) {
  const { isWishlisted, toggleWishlist } = useLibrary();
  const { toast } = useToast();
  const wished = isWishlisted(game.id);
  const isLive = game.category === 'live-dealers';

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(game.id);
    toast(wished ? `Removed ${game.title} from favorites` : `Added ${game.title} to favorites`);
  };

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={() => onPlay?.(game)}
        aria-label={`Play ${game.title}`}
        className="relative block w-full overflow-hidden rounded-card bg-bg-card focus-visible:ring-2 focus-visible:ring-accent-soft"
      >
        <div className="relative aspect-[3/4] w-full">
          <img
            src={game.cover}
            alt={game.title}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
          {game.isNew && (
            <span className="absolute left-2 top-2 rounded-full bg-accent-gradient px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow">
              New
            </span>
          )}
          {isLive && (
            <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-promo-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              <span className="size-1.5 rounded-full bg-white" /> Live
            </span>
          )}
          {game.jackpot && (
            <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold text-gold backdrop-blur">
              <Trophy size={10} /> {(game.jackpot / 1000).toFixed(0)}K
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/0 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between p-3 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-gradient px-3 py-1.5 text-xs font-semibold text-white shadow-glow">
              {isLive ? <Zap size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
              {isLive ? 'Join' : 'Play'}
            </span>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={handleWishlist}
        aria-label={wished ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={wished}
        className={`absolute right-2 top-2 inline-flex size-8 items-center justify-center rounded-full backdrop-blur transition-colors ${
          wished ? 'bg-accent text-white' : 'bg-black/45 text-white hover:bg-black/65'
        }`}
      >
        <Heart size={14} fill={wished ? 'currentColor' : 'none'} />
      </button>

      <div className="px-0.5 pt-2">
        <p className="truncate text-sm font-semibold text-text">{game.title}</p>
        <p className="truncate text-xs text-text-dim">{game.provider}</p>
        <MetaBadges game={game} />
      </div>
    </div>
  );
}

export function GameGridSkeleton({ count = 10 }) {
  return (
    <div className={GRID}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[3/4] w-full rounded-card bg-bg-card" />
          <div className="mt-2 h-3 w-3/4 rounded bg-bg-card" />
          <div className="mt-1.5 h-2.5 w-1/2 rounded bg-bg-card" />
        </div>
      ))}
    </div>
  );
}

export default function GameGrid({ games, onPlay }) {
  return (
    <div className={GRID}>
      {games.map((g) => (
        <GameGridCard key={g.id} game={g} onPlay={onPlay} />
      ))}
    </div>
  );
}
