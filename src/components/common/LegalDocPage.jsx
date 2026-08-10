import { Link } from 'react-router-dom';
import { CalendarClock, ChevronRight, Info, List, Mail } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs.jsx';
import FaqAccordion from './FaqAccordion.jsx';
import { usePageMeta } from '@/hooks/usePageMeta.js';
import { ROUTES } from '@/constants/routes.js';

/* Renders one content block. Pages author content as plain data (see below). */
function Block({ block }) {
  switch (block.type) {
    case 'subheading':
      return <h3 className="pt-2 text-base font-semibold text-text">{block.text}</h3>;
    case 'ul':
      return (
        <ul className="space-y-2">
          {block.items.map((it) => (
            <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-text-muted">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-soft" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="space-y-2">
          {block.items.map((it, i) => (
            <li key={it} className="flex gap-3 text-sm leading-relaxed text-text-muted">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-[11px] font-bold text-accent-soft">
                {i + 1}
              </span>
              <span>{it}</span>
            </li>
          ))}
        </ol>
      );
    case 'note':
      return (
        <div className="flex gap-2.5 rounded-card border border-accent/30 bg-accent/10 px-4 py-3 text-sm leading-relaxed text-text-muted">
          <Info size={16} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
          <span>{block.text}</span>
        </div>
      );
    case 'p':
    default:
      return <p className="text-sm leading-relaxed text-text-muted">{block.text}</p>;
  }
}

/**
 * Shared layout for long-form informational / legal pages.
 * Provides hero, breadcrumb, sticky table of contents, data-driven sections,
 * an optional FAQ, a contact block, and SEO meta tags.
 *
 * @param {{
 *   title: string, subtitle?: string, description?: string, lastUpdated?: string,
 *   sections?: { id: string, heading: string, blocks: object[] }[],
 *   faqs?: { q: string, a: string }[], intro?: React.ReactNode
 * }} props
 */
export default function LegalDocPage({
  title,
  subtitle,
  description,
  lastUpdated,
  sections = [],
  faqs = [],
  intro = null,
}) {
  usePageMeta(title, description);

  const hasToc = sections.length > 0;
  const tocItems = [...sections, ...(faqs.length ? [{ id: 'faq', heading: 'FAQ' }] : [])];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-card border border-line bg-bg-card px-6 py-8 sm:px-10 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-64"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(123,47,247,0.4) 0%, rgba(123,47,247,0.15) 40%, transparent 75%)',
          }}
        />
        <div className="relative">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.HOME }, { label: 'About Us' }, { label: title }]}
          />
          <h1 className="mt-4 font-base-runner text-[30px] capitalize leading-none text-white sm:text-[40px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm text-text-muted sm:text-base">{subtitle}</p>
          )}
          {lastUpdated && (
            <p className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-chip px-3 py-1 text-xs text-text-muted">
              <CalendarClock size={13} aria-hidden="true" /> Last updated: {lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* Mobile table of contents */}
      {hasToc && (
        <details className="group rounded-card border border-line bg-bg-card p-4 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-text">
            <span className="flex items-center gap-2">
              <List size={16} aria-hidden="true" /> On this page
            </span>
            <ChevronRight size={16} className="transition-transform group-open:rotate-90" />
          </summary>
          <nav className="mt-3 space-y-0.5" aria-label="On this page">
            {tocItems.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block rounded-md px-2 py-1.5 text-sm text-text-muted transition-colors hover:bg-bg-chip hover:text-text"
              >
                {s.heading}
              </a>
            ))}
          </nav>
        </details>
      )}

      <div className={`grid gap-8 ${hasToc ? 'lg:grid-cols-[240px_1fr]' : ''}`}>
        {/* Desktop sticky TOC */}
        {hasToc && (
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24 space-y-0.5">
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-text-dim">
                On this page
              </p>
              {tocItems.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block rounded-md px-2 py-1.5 text-sm text-text-muted transition-colors hover:bg-bg-chip hover:text-text"
                >
                  {s.heading}
                </a>
              ))}
            </nav>
          </aside>
        )}

        {/* Content */}
        <div className="min-w-0 space-y-10">
          {intro}

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold text-text sm:text-2xl">{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}

          {faqs.length > 0 && (
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl font-semibold text-text sm:text-2xl">
                Frequently asked questions
              </h2>
              <FaqAccordion items={faqs} />
            </section>
          )}

          {/* Contact block */}
          <section className="rounded-card border border-line bg-bg-card p-6">
            <h2 className="text-lg font-semibold text-text">Need help or have questions?</h2>
            <p className="mt-1 text-sm text-text-muted">
              Our team is here to help. Reach out and we&rsquo;ll get back to you.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Contact Us
              </Link>
              <a
                href="mailto:support@suprex.com"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-bg-chip px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
              >
                <Mail size={16} aria-hidden="true" /> support@suprex.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
