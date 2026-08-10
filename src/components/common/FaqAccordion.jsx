import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * A single collapsible FAQ row. Kept internal so the public API is just a list
 * of `{ q, a }` items, matching how FAQs are authored elsewhere in the app.
 */
function FaqRow({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="overflow-hidden rounded-card border border-line bg-bg-card transition-colors hover:border-accent/40">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft"
        >
          <span className="text-sm font-semibold text-text sm:text-base">{q}</span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`shrink-0 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      {open && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="px-5 pb-5 text-sm leading-relaxed text-text-muted animate-fade-in"
        >
          {a}
        </div>
      )}
    </div>
  );
}

/**
 * Reusable FAQ accordion.
 *
 * @param {{ items: { q: string, a: string }[], defaultOpenFirst?: boolean, className?: string }} props
 */
export default function FaqAccordion({ items = [], defaultOpenFirst = false, className = '' }) {
  if (!items.length) {
    return (
      <p className={`text-sm text-text-muted ${className}`}>No questions to show right now.</p>
    );
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <FaqRow key={item.q} q={item.q} a={item.a} defaultOpen={defaultOpenFirst && i === 0} />
      ))}
    </div>
  );
}
