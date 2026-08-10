import { Bot } from 'lucide-react';

/**
 * SUPREX AI Assistant avatar — gradient badge used in the header and on every
 * assistant message. `size` controls the square dimension in pixels.
 */
export default function AiAvatar({ size = 32, online = true, className = '' }) {
  return (
    <span className={`relative inline-grid shrink-0 place-items-center ${className}`}>
      <span
        className="grid place-items-center rounded-full bg-accent-gradient text-white shadow-glow"
        style={{ width: size, height: size }}
      >
        <Bot size={Math.round(size * 0.56)} aria-hidden="true" />
      </span>
      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-bg-card bg-green-500" />
      )}
    </span>
  );
}
