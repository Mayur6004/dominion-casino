import {
  BadgeCheck,
  Banknote,
  Gamepad2,
  Handshake,
  Headset,
  LineChart,
  Lock,
  Megaphone,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import Breadcrumbs from '@/components/common/Breadcrumbs.jsx';
import ContactForm from '@/components/common/ContactForm.jsx';
import { usePageMeta } from '@/hooks/usePageMeta.js';
import { PROVIDERS } from '@/data/games.js';
import { ROUTES } from '@/constants/routes.js';

const CATEGORIES = [
  {
    Icon: Gamepad2,
    title: 'Game Providers',
    text: 'World-class studios powering our library of slots, live tables, and game shows.',
  },
  {
    Icon: Server,
    title: 'Technology Partners',
    text: 'Cloud, streaming, and platform partners that keep SUPREX fast and reliable at scale.',
  },
  {
    Icon: Banknote,
    title: 'Payment Partners',
    text: 'Trusted payment processors enabling smooth, secure virtual-currency purchases.',
  },
  {
    Icon: Lock,
    title: 'Security Partners',
    text: 'Identity, fraud-prevention, and encryption specialists protecting every account.',
  },
  {
    Icon: Megaphone,
    title: 'Affiliate Partners',
    text: 'Creators and communities helping new players discover the SUPREX experience.',
  },
];

const BENEFITS = [
  { Icon: LineChart, title: 'Growth & Reach', text: 'Tap into a fast-growing, engaged player base of 50K+ and counting.' },
  { Icon: Zap, title: 'Fast Integration', text: 'Modern APIs and a dedicated team for a smooth, quick onboarding.' },
  { Icon: BadgeCheck, title: 'Trusted Brand', text: 'Align with a premium, responsibly-run social casino platform.' },
  { Icon: Headset, title: 'Dedicated Support', text: 'A named partner manager and 24/7 technical support.' },
];

export default function PartnersPage() {
  usePageMeta(
    'Partners',
    'Partner with SUPREX — game providers, technology, payments, security, and affiliate partnerships. Learn the benefits and get in touch.',
  );

  return (
    <div className="mx-auto max-w-6xl space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-card border border-line bg-bg-card px-6 py-10 text-center sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-72"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(123,47,247,0.45) 0%, rgba(123,47,247,0.18) 40%, transparent 75%)',
          }}
        />
        <div className="relative mx-auto max-w-3xl">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.HOME }, { label: 'About Us' }, { label: 'Partners' }]}
            className="flex justify-center"
          />
          <h1 className="mt-4 font-base-runner text-[32px] capitalize leading-none text-white sm:text-[44px]">
            Partners
          </h1>
          <p className="mt-3 text-sm text-text-muted sm:text-base">
            We build SUPREX together with the best studios, technology, and creators in the industry.
          </p>
        </div>
      </section>

      {/* Partner categories */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-text sm:text-2xl">How we partner</h2>
          <p className="mt-1 text-sm text-text-muted">
            A network of trusted partners across every part of the platform.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ Icon, title, text }) => (
            <article key={title} className="rounded-card border border-line bg-bg-card p-5">
              <span className="grid size-11 place-items-center rounded-lg bg-accent/15 text-accent-soft">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-text">{title}</h3>
              <p className="mt-1 text-sm text-text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Game provider logos (names) */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-text sm:text-2xl">Our game providers</h2>
          <p className="mt-1 text-sm text-text-muted">
            Games on SUPREX are powered by leading studios, including:
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {PROVIDERS.map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg-card px-4 py-2.5 text-sm font-medium text-text"
            >
              <Gamepad2 size={15} className="text-accent-soft" aria-hidden="true" />
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-text sm:text-2xl">Partnership benefits</h2>
          <p className="mt-1 text-sm text-text-muted">Why leading partners choose to work with us.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-card border border-line bg-bg-card p-5">
              <span className="grid size-10 place-items-center rounded-lg bg-accent/15 text-accent-soft">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-semibold text-text">{title}</h3>
              <p className="mt-1 text-sm text-text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Become a partner + form */}
      <section className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative overflow-hidden rounded-card border border-line bg-bg-card p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 top-0 h-full w-64 bg-accent/15 blur-3xl"
          />
          <div className="relative">
            <span className="grid size-12 place-items-center rounded-full bg-accent-gradient text-white shadow-glow">
              <Handshake size={24} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-xl font-semibold text-text sm:text-2xl">Become a Partner</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Whether you build games, power payments, secure platforms, or lead a community, we want
              to hear from you. Tell us about your business and our partnerships team will be in touch.
            </p>
            <ul className="mt-4 space-y-2">
              {['Dedicated partner manager', 'Modern, well-documented APIs', 'Fast, supported onboarding'].map(
                (it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-text-muted">
                    <ShieldCheck size={15} className="shrink-0 text-accent-soft" aria-hidden="true" />
                    {it}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="rounded-card border border-line bg-bg-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-text sm:text-2xl">Partnership inquiries</h2>
          <p className="mt-1 text-sm text-text-muted">
            Fill out the form below — select &ldquo;Other&rdquo; as the category for partnership
            requests, or email{' '}
            <a href="mailto:business@suprex.com" className="text-accent-soft hover:underline">
              business@suprex.com
            </a>
            .
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
