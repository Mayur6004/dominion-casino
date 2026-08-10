import { ChevronRight, Headset, Mail, MessageCircle } from 'lucide-react';
import AiAvatar from './AiAvatar.jsx';

const ESCALATION_ICONS = {
  'Contact Support': Headset,
  'Live Chat': MessageCircle,
  'Email Support': Mail,
};

/**
 * Renders a single chat message. Assistant messages may carry:
 *   - `list`: structured rows (game recs, analytics, challenges)
 *   - `chips`: follow-up / navigation buttons
 *   - `escalate`: render the chips as support escalation cards
 *
 * @param {{ message: object, onChip: (chip: object) => void }} props
 */
export default function ChatMessage({ message, onChip }) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-accent px-4 py-2.5 text-sm leading-relaxed text-white">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2">
      <AiAvatar size={28} online={false} className="mt-0.5" />
      <div className="max-w-[85%] space-y-2">
        <div className="rounded-2xl rounded-bl-sm border border-line bg-bg-chip px-4 py-2.5 text-sm leading-relaxed text-text">
          {message.text}
        </div>

        {/* Structured list (recommendations, analytics, challenges) */}
        {message.list?.length > 0 && (
          <ul className="space-y-1.5">
            {message.list.map((row) => (
              <li
                key={row.title}
                className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg-card px-3 py-2 text-xs"
              >
                <span className="font-medium text-text">{row.title}</span>
                <span className="shrink-0 text-text-muted">{row.meta}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Support escalation cards */}
        {message.escalate && message.chips?.length > 0 && (
          <div className="grid gap-2">
            {message.chips.map((chip) => {
              const Icon = ESCALATION_ICONS[chip.label] || Headset;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => onChip(chip)}
                  className="flex items-center gap-3 rounded-lg border border-line bg-bg-card px-3 py-2.5 text-left transition-colors hover:border-accent/50 hover:bg-bg-elevated"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-soft">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-sm font-medium text-text">{chip.label}</span>
                  <ChevronRight size={16} className="text-text-dim" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}

        {/* Inline chips (navigation / follow-up) */}
        {!message.escalate && message.chips?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {message.chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => onChip(chip)}
                className="rounded-full bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent-soft transition-colors hover:bg-accent/25"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
