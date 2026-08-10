import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Headset, Search } from 'lucide-react';
import Breadcrumbs from '@/components/common/Breadcrumbs.jsx';
import FaqAccordion from '@/components/common/FaqAccordion.jsx';
import { usePageMeta } from '@/hooks/usePageMeta.js';
import { ROUTES } from '@/constants/routes.js';

const CATEGORIES = [
  {
    id: 'account',
    label: 'Account & Registration',
    faqs: [
      { q: 'How do I create a SUPREX account?', a: 'Click Register, enter your email, choose a secure password, and confirm via the verification email we send you. It takes under a minute.' },
      { q: 'Is SUPREX free to play?', a: 'Yes. SUPREX is a social casino you can play for free using virtual currencies. Optional coin packs are available for purchase.' },
      { q: 'Can I have more than one account?', a: 'No. Each player may hold only one account. Duplicate accounts may be suspended under our Terms of Service.' },
    ],
  },
  {
    id: 'login',
    label: 'Login & Password',
    faqs: [
      { q: 'I forgot my password — how do I reset it?', a: 'Select “Forgot Password” on the login page, enter your registered email, and follow the secure reset link. It expires shortly for your safety.' },
      { q: 'Why can’t I log in?', a: 'Double-check your email and password and that Caps Lock is off. If you’re still stuck, reset your password or contact support.' },
      { q: 'How do I keep my account secure?', a: 'Use a strong, unique password, never share your credentials, and enable two-factor authentication in your settings.' },
    ],
  },
  {
    id: 'payments',
    label: 'Deposits & Withdrawals',
    faqs: [
      { q: 'How do I buy coins?', a: 'Open your Wallet or visit Buy Coins, choose a coin pack, and complete checkout. Coins are credited instantly.' },
      { q: 'How long do withdrawals take?', a: 'Most withdrawals are processed within 24 hours once your account is fully verified.' },
      { q: 'What payment methods are accepted?', a: 'We support major cards and popular digital payment methods. Available options are shown at checkout based on your region.' },
    ],
  },
  {
    id: 'bonuses',
    label: 'Bonuses & Promotions',
    faqs: [
      { q: 'How do welcome bonuses work?', a: 'New players receive a welcome package on their first purchase. See the Promotions page for current offers and terms.' },
      { q: 'Why didn’t I receive my bonus?', a: 'Some bonuses require opting in or meeting eligibility criteria. Check the offer’s terms, and contact support if it’s still missing.' },
      { q: 'Do rewards expire?', a: 'Some promotions and rewards are time-limited. Expiry details are shown on each promotion.' },
    ],
  },
  {
    id: 'kyc',
    label: 'KYC Verification',
    faqs: [
      { q: 'Why do I need to verify my identity?', a: 'Verification confirms your age and identity, protects your account, and is required before redeeming sweepstakes prizes. See our KYC Policy for details.' },
      { q: 'How long does verification take?', a: 'Most submissions are reviewed within 24–48 hours; complex cases can take up to 5 business days.' },
      { q: 'My documents were rejected — what now?', a: 'You’ll get an explanation. Re-upload clear, valid, in-date documents whose details match your account.' },
    ],
  },
  {
    id: 'responsible',
    label: 'Responsible Gaming',
    faqs: [
      { q: 'Can I set spending or session limits?', a: 'Yes. Set personal limits in Settings → Responsible Gaming, in addition to the platform’s daily purchase cap.' },
      { q: 'How do I self-exclude?', a: 'Go to Settings → Responsible Gaming, choose a cooling-off or self-exclusion period, and confirm. It applies immediately.' },
      { q: 'Where can I get support?', a: 'Free, confidential help is available from organizations listed on our Responsible Gaming page, or email responsiblegaming@suprex.com.' },
    ],
  },
  {
    id: 'technical',
    label: 'Technical Support',
    faqs: [
      { q: 'A game won’t load — what should I do?', a: 'Try a hard refresh (Ctrl+Shift+R), clear your cache, or switch browsers. Most loading issues resolve this way.' },
      { q: 'Which devices are supported?', a: 'SUPREX is optimized for desktop, tablet, and mobile across modern browsers.' },
      { q: 'How do I report a bug?', a: 'Use the Contact Us form or Live Support chat with details and a screenshot, and our team will investigate.' },
    ],
  },
  {
    id: 'affiliate',
    label: 'Affiliate Program',
    faqs: [
      { q: 'How do I become an affiliate?', a: 'Apply through the Affiliates page. Once approved, you’ll get a unique referral link and access to the affiliate dashboard.' },
      { q: 'How are commissions paid?', a: 'We offer revenue share, CPA, and hybrid plans, paid on a regular monthly schedule. See the Affiliates page for details.' },
      { q: 'Where can I track my referrals?', a: 'Your affiliate dashboard provides real-time tracking and reporting on clicks, sign-ups, and earnings.' },
    ],
  },
];

export default function FaqsPage() {
  usePageMeta(
    'FAQs',
    'SUPREX FAQs — answers about accounts, login, deposits and withdrawals, bonuses, KYC, responsible gaming, technical support, and the affiliate program.',
  );

  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const visibleCategories = useMemo(() => {
    let cats = CATEGORIES;
    if (!isSearching && activeCat !== 'all') {
      cats = CATEGORIES.filter((c) => c.id === activeCat);
    }
    if (isSearching) {
      cats = CATEGORIES.map((c) => ({
        ...c,
        faqs: c.faqs.filter(
          (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q),
        ),
      })).filter((c) => c.faqs.length > 0);
    }
    return cats;
  }, [q, isSearching, activeCat]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-card border border-line bg-bg-card px-6 py-10 text-center sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-64"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(123,47,247,0.45) 0%, rgba(123,47,247,0.16) 40%, transparent 75%)',
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.HOME }, { label: 'Support' }, { label: 'FAQs' }]}
            className="flex justify-center"
          />
          <h1 className="mt-4 font-base-runner text-[30px] capitalize leading-none text-white sm:text-[42px]">
            FAQs
          </h1>
          <p className="mt-3 text-sm text-text-muted sm:text-base">
            Answers to the questions we hear most. Search or browse by category.
          </p>
          <div className="mx-auto mt-6 flex max-w-lg items-center gap-2 rounded-xl border border-line bg-bg-chip px-4 py-3 focus-within:ring-1 focus-within:ring-accent">
            <Search size={18} className="shrink-0 text-text-muted" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FAQs…"
              aria-label="Search FAQs"
              className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-dim"
            />
          </div>
        </div>
      </section>

      {/* Category tabs (hidden while searching) */}
      {!isSearching && (
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCat('all')}
            aria-pressed={activeCat === 'all'}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeCat === 'all' ? 'bg-accent text-white' : 'bg-bg-chip text-text-muted hover:text-text'
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCat(c.id)}
              aria-pressed={activeCat === c.id}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCat === c.id ? 'bg-accent text-white' : 'bg-bg-chip text-text-muted hover:text-text'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      {/* Results */}
      {visibleCategories.length === 0 ? (
        <div className="rounded-card border border-line bg-bg-card p-10 text-center">
          <p className="text-sm font-medium text-text">No FAQs match &ldquo;{query}&rdquo;</p>
          <p className="mt-1 text-sm text-text-muted">
            Try different keywords, or{' '}
            <Link to={ROUTES.CONTACT} className="text-accent-soft hover:underline">
              contact support
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleCategories.map((c) => (
            <section key={c.id} className="space-y-3">
              <h2 className="text-lg font-semibold text-text sm:text-xl">{c.label}</h2>
              <FaqAccordion items={c.faqs} />
            </section>
          ))}
        </div>
      )}

      {/* Contact CTA */}
      <section className="relative overflow-hidden rounded-card border border-line bg-bg-card p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-0 h-full w-72 bg-accent/15 blur-3xl"
        />
        <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-gradient text-white shadow-glow">
              <Headset size={24} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-text">Still need help?</h2>
              <p className="mt-1 text-sm text-text-muted">Our support team is available 24/7.</p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Contact Support
            </Link>
            <Link
              to={ROUTES.HELP_CENTER}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-bg-chip px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
            >
              Help Center
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
