import { useEffect } from 'react';

const SITE = 'SUPREX';

/**
 * Lightweight SEO helper for this SPA: sets the document title and meta
 * description while a page is mounted, then restores the previous values on
 * unmount. No external head-management dependency required.
 *
 * @param {string} title - page title (suffixed with the site name)
 * @param {string} [description] - meta description content
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) document.title = `${title} · ${SITE}`;

    let meta = document.querySelector('meta[name="description"]');
    let createdMeta = false;
    let prevDescription = null;

    if (description) {
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
        createdMeta = true;
      } else {
        prevDescription = meta.getAttribute('content');
      }
      meta.setAttribute('content', description);
    }

    return () => {
      document.title = prevTitle;
      if (meta && description) {
        if (createdMeta) meta.remove();
        else meta.setAttribute('content', prevDescription ?? '');
      }
    };
  }, [title, description]);
}
