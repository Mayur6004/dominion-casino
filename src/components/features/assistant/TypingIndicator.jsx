import AiAvatar from './AiAvatar.jsx';

/** Animated "assistant is typing" bubble. */
export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2" aria-label="Assistant is typing" role="status">
      <AiAvatar size={28} online={false} />
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-line bg-bg-chip px-4 py-3">
        {[0, 150, 300].map((d) => (
          <span
            key={d}
            className="size-1.5 animate-bounce rounded-full bg-text-muted"
            style={{ animationDelay: `${d}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
