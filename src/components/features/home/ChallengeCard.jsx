import { Clock, Trophy } from 'lucide-react';

export default function ChallengeCard({ challenge, onPlay, fluid = false }) {
  return (
    <article
      className={`flex gap-4 rounded-card border border-line bg-bg-card p-4 ${
        fluid ? 'h-full w-full' : 'h-full w-[400px] shrink-0'
      }`}
    >
      <button
        type="button"
        onClick={() => onPlay?.(challenge)}
        aria-label={`Play ${challenge.title}`}
        className="h-[180px] w-[144px] shrink-0 overflow-hidden rounded-lg"
      >
        <img
          src={challenge.cover}
          alt={challenge.title}
          className="h-full w-full object-cover"
        />
      </button>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight text-text line-clamp-1">
            {challenge.title}
          </h3>
          <p className="mt-2 min-h-[40px] text-sm text-text-muted line-clamp-2">
            {challenge.objective}
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="inline-flex items-center gap-1.5 text-text-muted">
              <Trophy size={14} /> Prize:
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-text">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-gradient text-[10px] font-bold text-white">
                D1
              </span>
              {challenge.prize.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="inline-flex items-center gap-1.5 text-text-muted">
              <Clock size={14} /> Expires:
            </span>
            <span className="text-text">{challenge.expires}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
