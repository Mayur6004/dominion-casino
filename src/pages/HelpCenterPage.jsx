import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Gamepad2,
  Gift,
  Headset,
  MessageCircle,
  Search,
  ShieldCheck,
  ShieldHalf,
} from 'lucide-react';
import FaqAccordion from '@/components/common/FaqAccordion.jsx';
import { ROUTES } from '@/constants/routes.js';

const CATEGORIES = [
  {
    id: 'account',
    title: 'Account & Security',
    Icon: ShieldCheck,
    topics: ['Login issues', 'Password reset', 'Two-factor authentication', 'Account verification'],
  },
  {
    id: 'payments',
    title: 'Deposits & Withdrawals',
    Icon: CreditCard,
    topics: ['Payment methods', 'Deposit processing', 'Withdrawal processing', 'Transaction history'],
  },
  {
    id: 'bonuses',
    title: 'Bonuses & Promotions',
    Icon: Gift,
    topics: ['Bonus eligibility', 'Challenge rewards', 'VIP rewards', 'Promotional terms'],
  },
  {
    id: 'games',
    title: 'Games & Gameplay',
    Icon: Gamepad2,
    topics: ['Game rules', 'RTP information', 'Provider information', 'Technical issues'],
  },
  {
    id: 'responsible',
    title: 'Responsible Gaming',
    Icon: ShieldHalf,
    topics: ['Self-exclusion', 'Deposit limits', 'Account restrictions', 'Safety resources'],
  },
];

const FAQS = [
  {
    q: 'How do I create an account?',
    a: 'Click the Register button in the top navigation, enter your email address, create a secure password, and confirm your account through the verification email we send to your inbox.',
  },
  {
    q: 'How do I reset my password?',
    a: 'Select “Forgot Password” on the login page, enter your registered email, and follow the link in the reset email. For security, the link expires after a short time.',
  },
  {
    q: 'How long do withdrawals take?',
    a: 'Most withdrawals are processed within 24 hours once your account is verified. Processing times can vary slightly depending on your chosen payment method.',
  },
  {
    q: 'Why was my account verification rejected?',
    a: 'Verification is usually rejected when documents are blurry, expired, or the details don’t match your account. Re-upload clear, valid documents and our team will review again within 24–48 hours.',
  },
  {
    q: 'How do challenge rewards work?',
    a: 'Complete the objectives shown on the Challenges page to unlock rewards. Progress updates automatically as you play, and rewards are credited to your balance once a challenge is completed.',
  },
  {
    q: 'How can I contact support?',
    a: 'You can reach us anytime via Live Support chat, the Contact Us form, or by emailing support@suprex.com. Our team is available 24/7.',
  },
];

/* ───────────────────────── Hero ───────────────────────── */

function Hero({ query, setQuery }) {
  return (
    <section className="relative overflow-hidden rounded-card border border-line bg-bg-card px-6 py-10 text-center sm:px-10 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-72"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(123,47,247,0.45) 0%, rgba(123,47,247,0.18) 40%, transparent 75%)',
        }}
      />
      <div className="relative mx-auto max-w-2xl">
        <h1 className="font-base-runner text-[32px] capitalize leading-none text-white sm:text-[44px]">
          Help Center
        </h1>
        <p className="mt-3 text-sm text-text-muted sm:text-base">
          Find answers to common questions and get support quickly.
        </p>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-6 flex max-w-lg items-center gap-2 rounded-xl border border-line bg-bg-chip px-4 py-3 focus-within:ring-1 focus-within:ring-accent"
        >
          <Search size={18} className="shrink-0 text-text-muted" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help articles…"
            aria-label="Search help articles"
            className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-dim"
          />
        </form>
      </div>
    </section>
  );
}

/* ───────────────────────── Category cards ───────────────────────── */

function CategoryCard({ title, Icon, topics }) {
  return (
    <article className="group flex flex-col rounded-card border border-line bg-bg-card p-5 transition-colors hover:border-accent/50">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-soft">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 className="text-base font-semibold text-text">{title}</h3>
      </div>
      <ul className="space-y-2">
        {topics.map((t) => (
          <li key={t}>
            <Link
              to={ROUTES.CONTACT}
              className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-accent-soft"
            >
              <span className="size-1.5 shrink-0 rounded-full bg-text-dim group-hover:bg-accent-soft" />
              {t}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function HelpCenterPage() {
  const [query, setQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.topics.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query]);

  const isSearching = query.trim().length > 0;
  const noResults = isSearching && filteredCategories.length === 0 && filteredFaqs.length === 0;

  return (
    <div className="mx-auto max-w-6xl space-y-12">
      <Hero query={query} setQuery={setQuery} />

      {noResults && (
        <p className="rounded-card border border-line bg-bg-card px-6 py-10 text-center text-sm text-text-muted">
          No results for “{query}”. Try a different search, or{' '}
          <Link to={ROUTES.CONTACT} className="text-accent-soft hover:underline">
            contact our support team
          </Link>
          .
        </p>
      )}

      {filteredCategories.length > 0 && (
        <section className="space-y-5">
          <div>
            <h2 className="text-xl font-semibold text-text sm:text-2xl">Browse by category</h2>
            <p className="mt-1 text-sm text-text-muted">
              Pick a topic to find the help you need.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((c) => (
              <CategoryCard key={c.id} {...c} />
            ))}
          </div>
        </section>
      )}

      {filteredFaqs.length > 0 && (
        <section className="space-y-5">
          <div>
            <h2 className="text-xl font-semibold text-text sm:text-2xl">
              Frequently asked questions
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Quick answers to the questions we hear most.
            </p>
          </div>
          <FaqAccordion items={filteredFaqs} defaultOpenFirst={!isSearching} />
        </section>
      )}

      {/* Support CTA */}
      <section className="relative overflow-hidden rounded-card border border-line bg-bg-card p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-0 h-full w-72 bg-accent/15 blur-3xl"
        />
        <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-gradient text-white shadow-glow">
              <Headset size={24} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-text sm:text-xl">Need more help?</h2>
              <p className="mt-1 text-sm text-text-muted">
                Our support team is available 24/7 to get you back to the game.
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <Headset size={16} aria-hidden="true" /> Contact Support
            </Link>
            <Link
              to={ROUTES.LIVE_SUPPORT}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-bg-chip px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
            >
              <MessageCircle size={16} aria-hidden="true" /> Live Chat
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
