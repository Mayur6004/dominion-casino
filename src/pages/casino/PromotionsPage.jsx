import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Coins,
  Crown,
  Gift,
  PiggyBank,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react';
import Breadcrumbs from '@/components/common/Breadcrumbs.jsx';
import { usePageMeta } from '@/hooks/usePageMeta.js';
import { ROUTES } from '@/constants/routes.js';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'welcome', label: 'Welcome' },
  { id: 'deposit', label: 'Deposit' },
  { id: 'cashback', label: 'Cashback' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'seasonal', label: 'Seasonal' },
  { id: 'vip', label: 'VIP' },
];

const PROMOTIONS = [
  {
    id: 'welcome',
    type: 'welcome',
    Icon: Gift,
    badge: 'New Players',
    title: 'Welcome Bonus',
    text: 'Kick off your SUPREX journey with a generous welcome package of free coins on your first purchase.',
    reward: 'Up to 200% + 50 free spins',
    expiry: 'Always on',
    urgent: false,
    to: ROUTES.BUY_COINS,
  },
  {
    id: 'deposit',
    type: 'deposit',
    Icon: Coins,
    badge: 'Top Up',
    title: 'Deposit Bonus',
    text: 'Get extra Social Chips every time you top up. The more you buy, the bigger the boost.',
    reward: 'Up to 100% extra coins',
    expiry: 'Ongoing',
    urgent: false,
    to: ROUTES.BUY_COINS,
  },
  {
    id: 'cashback',
    type: 'cashback',
    Icon: PiggyBank,
    badge: 'Every Monday',
    title: 'Weekly Cashback',
    text: 'Get a percentage of your net weekly play back as bonus coins — win or lose.',
    reward: 'Up to 15% cashback',
    expiry: 'Resets weekly',
    urgent: false,
    to: ROUTES.VIP_REWARDS,
  },
  {
    id: 'race',
    type: 'weekly',
    Icon: Timer,
    badge: 'Limited',
    title: 'Weekly Races',
    text: 'Climb the leaderboard in our weekly races and share a huge prize pool with top players.',
    reward: '100,000 SC prize pool',
    expiry: 'Ends in 3 days',
    urgent: true,
    to: ROUTES.WEEKLY_RACES,
  },
  {
    id: 'seasonal',
    type: 'seasonal',
    Icon: Sparkles,
    badge: 'Summer Event',
    title: 'Summer Splash',
    text: 'Seasonal campaign with daily drops, themed games, and limited-time rewards all summer long.',
    reward: 'Daily coin drops',
    expiry: 'Ends Aug 31',
    urgent: false,
    to: ROUTES.HOME,
  },
  {
    id: 'vip',
    type: 'vip',
    Icon: Crown,
    badge: 'VIP',
    title: 'VIP Rewards',
    text: 'Unlock tiered rewards, faster withdrawals, and a dedicated host as you climb the VIP ladder.',
    reward: 'Exclusive tier perks',
    expiry: 'Ongoing',
    urgent: false,
    to: ROUTES.VIP_REWARDS,
  },
  {
    id: 'challenges',
    type: 'weekly',
    Icon: Target,
    badge: 'Missions',
    title: 'Challenges & Missions',
    text: 'Complete in-game challenges and missions to earn coins, boosts, and exclusive rewards.',
    reward: 'Up to 250 SC per challenge',
    expiry: 'Refreshes daily',
    urgent: false,
    to: ROUTES.CHALLENGES,
  },
  {
    id: 'daily',
    type: 'deposit',
    Icon: CalendarDays,
    badge: 'Daily',
    title: 'Daily Reward Chest',
    text: 'Log in every day to open your free reward chest — streaks unlock bigger prizes.',
    reward: 'Free coins daily',
    expiry: 'Resets at midnight',
    urgent: false,
    to: ROUTES.HOME,
  },
];

function PromoCard({ promo }) {
  const { Icon } = promo;
  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-line bg-bg-card transition-colors hover:border-accent/50">
      <div className="relative flex items-center gap-3 border-b border-line p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/15 blur-2xl"
        />
        <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
          <Icon size={24} aria-hidden="true" />
        </span>
        <div className="relative min-w-0">
          <span className="inline-block rounded-full bg-bg-chip px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-soft">
            {promo.badge}
          </span>
          <h3 className="mt-1 truncate text-base font-semibold text-text">{promo.title}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-text-muted">{promo.text}</p>
        <div className="mt-4 rounded-lg bg-bg-chip px-3 py-2">
          <p className="text-[11px] uppercase tracking-wide text-text-dim">Reward</p>
          <p className="text-sm font-semibold text-text">{promo.reward}</p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 text-xs ${
              promo.urgent ? 'font-semibold text-promo-red' : 'text-text-muted'
            }`}
          >
            <Timer size={12} aria-hidden="true" /> {promo.expiry}
          </span>
          <Link
            to={promo.to}
            className="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Claim
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function PromotionsPage() {
  usePageMeta(
    'Promotions',
    'SUPREX promotions — welcome bonuses, deposit bonuses, cashback, weekly races, seasonal campaigns, VIP rewards, and challenges.',
  );

  const [filter, setFilter] = useState('all');
  const visible = useMemo(
    () => (filter === 'all' ? PROMOTIONS : PROMOTIONS.filter((p) => p.type === filter)),
    [filter],
  );

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-card border border-line bg-bg-card px-6 py-8 sm:px-10 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-64"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 40% 0%, rgba(123,47,247,0.45) 0%, rgba(123,47,247,0.16) 40%, transparent 75%)',
          }}
        />
        <div className="relative">
          <Breadcrumbs items={[{ label: 'Home', to: ROUTES.HOME }, { label: 'Casino' }, { label: 'Promotions' }]} />
          <h1 className="mt-4 font-base-runner text-[30px] capitalize leading-none text-white sm:text-[42px]">
            Promotions
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-text-muted sm:text-base">
            Bonuses, cashback, races, and rewards — there&rsquo;s always something to claim on SUPREX.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f.id
                ? 'bg-accent text-white'
                : 'bg-bg-chip text-text-muted hover:text-text'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <div className="rounded-card border border-line bg-bg-card p-10 text-center text-sm text-text-muted">
          No promotions in this category right now. Check back soon!
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <PromoCard key={p.id} promo={p} />
          ))}
        </div>
      )}

      {/* Terms */}
      <section className="rounded-card border border-line bg-bg-card p-6">
        <h2 className="text-base font-semibold text-text">Promotion terms &amp; conditions</h2>
        <ul className="mt-3 space-y-2">
          {[
            'All promotions are subject to SUPREX’s general Terms of Service and the specific terms of each offer.',
            'Bonuses, rewards, and virtual currencies have no real-world cash value.',
            'Promotions may be modified or withdrawn at any time, and rewards obtained through abuse may be voided.',
            'Expiry dates and reward amounts shown are illustrative and may vary by player and region.',
          ].map((t) => (
            <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-text-muted">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-soft" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <Link
          to={ROUTES.TERMS}
          className="mt-4 inline-flex text-sm font-semibold text-accent-soft hover:underline"
        >
          Read full Terms of Service →
        </Link>
      </section>
    </div>
  );
}
