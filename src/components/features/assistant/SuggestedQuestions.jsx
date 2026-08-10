import { Sparkles } from 'lucide-react';

/**
 * A row of tappable suggested questions / quick actions.
 *
 * @param {{ title?: string, items: string[], onPick: (q: string) => void }} props
 */
export default function SuggestedQuestions({ title, items = [], onPick }) {
  if (!items.length) return null;
  return (
    <div className="space-y-2">
      {title && (
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-dim">
          <Sparkles size={13} aria-hidden="true" /> {title}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {items.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onPick(q)}
            className="rounded-full border border-line bg-bg-chip px-3 py-1.5 text-left text-xs font-medium text-text-muted transition-colors hover:border-accent/50 hover:text-text"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
