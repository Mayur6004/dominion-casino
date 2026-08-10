import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useAssistant } from '@/context/AssistantContext.jsx';
import {
  ADMIN_QUICK_ACTIONS,
  ADMIN_SUGGESTIONS,
  PLAYER_QUICK_ACTIONS,
  PLAYER_SUGGESTIONS,
  WELCOME_BULLETS,
} from '@/data/assistantKnowledge.js';
import AiAvatar from './AiAvatar.jsx';
import ChatMessage from './ChatMessage.jsx';
import TypingIndicator from './TypingIndicator.jsx';
import SuggestedQuestions from './SuggestedQuestions.jsx';

export default function ChatWindow() {
  const {
    messages,
    typing,
    fullscreen,
    isAdmin,
    send,
    runChip,
    closePanel,
    toggleFullscreen,
    clearChat,
  } = useAssistant();

  const [text, setText] = useState('');
  const scrollRef = useRef(null);

  const quickActions = isAdmin ? ADMIN_QUICK_ACTIONS : PLAYER_QUICK_ACTIONS;
  const suggestions = isAdmin ? ADMIN_SUGGESTIONS : PLAYER_SUGGESTIONS;
  const isFresh = messages.length <= 1;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const submit = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    send(value);
    setText('');
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-bg-card">
      {/* Header */}
      <header className="flex items-center justify-between gap-2 border-b border-line bg-bg-surface px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <AiAvatar size={36} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-text">SUPREX AI Assistant</p>
            <p className="flex items-center gap-1 text-xs text-green-400">
              <span className="size-1.5 rounded-full bg-green-500" /> Online · replies instantly
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={clearChat}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="grid size-8 place-items-center rounded-lg text-text-muted transition-colors hover:bg-bg-chip hover:text-text"
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            title={fullscreen ? 'Exit full screen' : 'Full screen'}
            aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}
            className="hidden size-8 place-items-center rounded-lg text-text-muted transition-colors hover:bg-bg-chip hover:text-text sm:grid"
          >
            {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button
            type="button"
            onClick={closePanel}
            title="Close"
            aria-label="Close assistant"
            className="grid size-8 place-items-center rounded-lg text-text-muted transition-colors hover:bg-bg-chip hover:text-text"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto p-4"
        role="log"
        aria-live="polite"
        aria-label="Conversation"
      >
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} onChip={runChip} />
        ))}

        {/* Welcome experience on a fresh conversation */}
        {isFresh && (
          <div className="space-y-4 pt-1 animate-fade-in">
            <div className="rounded-card border border-line bg-bg-chip p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent-soft">
                <Sparkles size={13} aria-hidden="true" /> I can help with
              </p>
              <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-text-muted">
                {WELCOME_BULLETS.map((b) => (
                  <li key={b} className="flex items-center gap-1.5">
                    <span className="size-1 rounded-full bg-accent-soft" /> {b}
                  </li>
                ))}
              </ul>
            </div>
            <SuggestedQuestions title="Quick actions" items={quickActions} onPick={send} />
          </div>
        )}

        {typing && <TypingIndicator />}
      </div>

      {/* Persistent suggestions strip */}
      {!isFresh && !typing && (
        <div className="border-t border-line px-4 pt-3">
          <SuggestedQuestions items={suggestions.slice(0, 3)} onPick={send} />
        </div>
      )}

      {/* Composer */}
      <form onSubmit={submit} className="flex items-center gap-2 p-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask me anything…"
          aria-label="Message the assistant"
          className="h-11 flex-1 rounded-lg border border-line bg-bg-chip px-4 text-sm text-text outline-none transition-colors placeholder:text-text-dim focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-white transition-colors hover:bg-accent-hover disabled:opacity-40"
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
