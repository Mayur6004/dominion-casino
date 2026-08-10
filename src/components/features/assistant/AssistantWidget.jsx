import { useEffect } from 'react';
import { MessageSquareText } from 'lucide-react';
import { useAssistant } from '@/context/AssistantContext.jsx';
import ChatWindow from './ChatWindow.jsx';

/**
 * Floating SUPREX AI Assistant widget.
 * States: minimized (launcher button), expanded (docked card / mobile full-screen),
 * and full-screen (desktop toggle).
 */
export default function AssistantWidget() {
  const { open, fullscreen, unread, openPanel, closePanel } = useAssistant();

  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && closePanel();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closePanel]);

  const panelClass = fullscreen
    ? 'fixed inset-0 z-[70] flex flex-col overflow-hidden sm:inset-4 sm:rounded-card sm:border sm:border-line sm:shadow-card animate-slide-up'
    : 'fixed inset-0 z-[70] flex flex-col overflow-hidden sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[620px] sm:max-h-[calc(100dvh-3rem)] sm:w-[400px] sm:rounded-card sm:border sm:border-line sm:shadow-card animate-slide-up';

  return (
    <>
      {/* Launcher */}
      {!open && (
        <button
          type="button"
          onClick={openPanel}
          aria-label="Open SUPREX AI Assistant"
          className="group fixed bottom-5 right-5 z-[60] grid size-16 place-items-center rounded-full bg-accent-gradient text-white shadow-glow transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft sm:bottom-6 sm:right-6"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent/40 group-hover:animate-none"
          />
          <MessageSquareText size={24} />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-promo-red text-[10px] font-bold text-white">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </button>
      )}

      {/* Panel */}
      {open && (
        <div className={panelClass} role="dialog" aria-modal="false" aria-label="SUPREX AI Assistant">
          <ChatWindow />
        </div>
      )}
    </>
  );
}
