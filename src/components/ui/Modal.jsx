import { useEffect } from 'react';
import { createPortal } from 'react-dom';

/**
 * Accessible modal rendered through a portal on document.body.
 *
 * - Single semi-transparent backdrop (no nested overlays).
 * - Sits above all app chrome via a high z-index.
 * - Closes on ESC, backdrop click, and locks body scroll while open.
 * - Centered on tablet/desktop; top-aligned + scrollable on small screens.
 */
export default function Modal({ open, onClose, children, labelledBy, className = '' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      // Inline z-index (not an arbitrary Tailwind class) so it always applies,
      // even before the JIT has generated a `z-[…]` utility — keeps the modal
      // above the sticky header (z-30) and fixed sidebar (z-50).
      style={{ zIndex: 100 }}
      className="fixed inset-0 flex items-start justify-center overflow-y-auto p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      {/* single backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        aria-hidden="true"
        onClick={onClose}
      />
      {/* panel */}
      <div className={`relative z-10 my-auto w-full animate-slide-up ${className}`}>{children}</div>
    </div>,
    document.body,
  );
}
