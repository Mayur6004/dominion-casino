import { useCallback, useEffect, useRef } from 'react';

/**
 * Infinite, GPU-accelerated auto-scrolling carousel.
 *
 * Drives a duplicated track via `translate3d` in a single requestAnimationFrame
 * loop — no React re-renders per frame. The track must contain the items twice
 * (`[...items, ...items]`); the loop wraps by exactly one set width so it never
 * jumps. Auto-scroll pauses on hover, while dragging, when the tab is hidden,
 * and under `prefers-reduced-motion`. Manual prev/next ease via a short tween.
 *
 * Returns refs + event handlers to spread onto the container, plus prev/next.
 */
export function useAutoCarousel({ speed = 45 } = {}) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const s = useRef({
    offset: 0,
    half: 0,
    stride: 380,
    hover: false,
    dragging: false,
    reduced: false,
    tweenActive: false,
    tweenTo: 0,
    dragStartX: 0,
    dragStartOffset: 0,
    moved: 0,
    justDragged: false,
    raf: 0,
    last: 0,
  }).current;

  const apply = useCallback(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-s.offset}px,0,0)`;
    }
  }, [s]);

  const wrap = useCallback(() => {
    if (s.half <= 0) return;
    if (s.offset >= s.half) s.offset -= s.half;
    else if (s.offset < 0) s.offset += s.half;
  }, [s]);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const kids = track?.children;
    if (!kids || kids.length < 2) return;
    // stride = card width + gap (distance between two adjacent cards)
    s.stride = kids[1].offsetLeft - kids[0].offsetLeft;
    // one set = exactly half the (doubled) children — wrap by this for seamless loop
    s.half = s.stride * (kids.length / 2);
  }, [s]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    s.reduced = mq.matches;
    measure();
    apply();

    const tick = (ts) => {
      s.raf = requestAnimationFrame(tick);
      const dt = Math.min(ts - (s.last || ts), 50);
      s.last = ts;

      if (s.tweenActive) {
        s.offset += (s.tweenTo - s.offset) * 0.18;
        if (Math.abs(s.tweenTo - s.offset) < 0.5) {
          s.offset = s.tweenTo;
          s.tweenActive = false;
          wrap();
        }
      } else {
        const running = !s.hover && !s.dragging && !document.hidden && !s.reduced;
        if (running) {
          s.offset += (speed * dt) / 1000;
          wrap();
        }
      }
      apply();
    };
    s.raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(measure);
    ro.observe(track);
    const onMq = (e) => {
      s.reduced = e.matches;
    };
    mq.addEventListener?.('change', onMq);

    return () => {
      cancelAnimationFrame(s.raf);
      ro.disconnect();
      mq.removeEventListener?.('change', onMq);
    };
  }, [apply, wrap, measure, speed, s]);

  /* ── hover ── */
  const onMouseEnter = useCallback(() => {
    s.hover = true;
  }, [s]);
  const onMouseLeave = useCallback(() => {
    s.hover = false;
  }, [s]);

  /* ── drag / swipe ── */
  const onPointerDown = useCallback(
    (e) => {
      s.dragging = true;
      s.dragStartX = e.clientX;
      s.dragStartOffset = s.offset;
      s.moved = 0;
      s.tweenActive = false;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* no-op */
      }
      if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
    },
    [s],
  );

  const onPointerMove = useCallback(
    (e) => {
      if (!s.dragging) return;
      const dx = e.clientX - s.dragStartX;
      s.moved = Math.max(s.moved, Math.abs(dx));
      s.offset = s.dragStartOffset - dx;
      wrap();
      apply();
    },
    [s, wrap, apply],
  );

  const endDrag = useCallback(
    (e) => {
      if (!s.dragging) return;
      s.dragging = false;
      if (s.moved > 6) {
        s.justDragged = true;
        setTimeout(() => {
          s.justDragged = false;
        }, 0);
      }
      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {
        /* no-op */
      }
      if (containerRef.current) containerRef.current.style.cursor = 'grab';
    },
    [s],
  );

  // Swallow the click that follows a drag so cards don't fire mid-swipe.
  const onClickCapture = useCallback(
    (e) => {
      if (s.justDragged) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
    [s],
  );

  /* ── manual nav ── */
  const nudge = useCallback(
    (dir) => {
      let to = s.offset + dir * s.stride;
      if (to < 0) {
        // pre-shift into positive range so we never expose empty space
        s.offset += s.half;
        to += s.half;
        apply();
      }
      s.tweenTo = to;
      s.tweenActive = true;
    },
    [s, apply],
  );
  const prev = useCallback(() => nudge(-1), [nudge]);
  const next = useCallback(() => nudge(1), [nudge]);

  return {
    containerRef,
    trackRef,
    prev,
    next,
    handlers: {
      onMouseEnter,
      onMouseLeave,
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture,
    },
  };
}
