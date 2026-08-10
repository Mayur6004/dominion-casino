import { Link } from 'react-router-dom';
import {
  Compass,
  Gamepad2,
  Gift,
  Heart,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
} from 'lucide-react';
import Breadcrumbs from '@/components/common/Breadcrumbs.jsx';
import { usePageMeta } from '@/hooks/usePageMeta.js';
import { ROUTES } from '@/constants/routes.js';

const STATS = [
  { value: '50K+', label: 'Players' },
  { value: '1,000+', label: 'Games' },
  { value: '24/7', label: 'Support' },
  { value: '99.9%', label: 'Uptime' },
];

const VALUES = [
  { Icon: Heart, title: 'Players First', text: 'Every decision starts with the player experience and long-term enjoyment.' },
  { Icon: ShieldCheck, title: 'Safe & Fair', text: 'Certified game logic, secure accounts, and responsible-play tools by default.' },
  { Icon: Sparkles, title: 'Always Fresh', text: 'New games, challenges, and rewards added continuously to keep things exciting.' },
  { Icon: Users, title: 'Community', text: 'A vibrant, welcoming community at the heart of everything we build.' },
];

const HIGHLIGHTS = [
  { Icon: Gamepad2, title: 'Thousands of Games', text: 'Slots, live tables, game shows, and SUPREX Originals from top studios.' },
  { Icon: Trophy, title: 'Challenges & Races', text: 'Daily challenges, weekly races, and leaderboards with real stakes for bragging rights.' },
  { Icon: Gift, title: 'Rewards & VIP', text: 'Free coins, daily chests, and a VIP program that rewards your loyalty.' },
  { Icon: ShieldCheck, title: 'Secure Platform', text: 'Encrypted accounts, verified identity, and 24/7 support you can rely on.' },
];

const ROADMAP = [
  { phase: 'Now', title: 'World-class core experience', text: 'A fast, beautiful, mobile-first social casino with a deep game library.' },
  { phase: 'Next', title: 'Smarter personalization', text: 'AI-assisted recommendations, an in-app assistant, and tailored rewards.' },
  { phase: 'Later', title: 'Bigger community', text: 'Expanded tournaments, social features, and new sweepstakes experiences.' },
];

function SectionHeading({ children, sub }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-text sm:text-2xl">{children}</h2>
      {sub && <p className="mt-1 text-sm text-text-muted">{sub}</p>}
    </div>
  );
}

export default function OurStoryPage() {
  usePageMeta(
    'Our Story',
    'The story behind SUPREX — our mission, vision, core values, and commitment to a safe, fun, social casino experience.',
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
            items={[{ label: 'Home', to: ROUTES.HOME }, { label: 'About Us' }, { label: 'Our Story' }]}
            className="flex justify-center"
          />
          <h1 className="mt-4 font-base-runner text-[32px] capitalize leading-none text-white sm:text-[44px]">
            Our Story
          </h1>
          <p className="mt-3 text-sm text-text-muted sm:text-base">
            Building the next generation of social casino entertainment — where the thrill of the
            game is always for fun.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-card border border-line bg-bg-card px-4 py-5 text-center"
          >
            <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-xs text-text-muted sm:text-sm">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Company overview */}
      <section className="space-y-4">
        <SectionHeading>Who we are</SectionHeading>
        <p className="max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
          SUPREX is a modern social casino platform built for players who love the excitement of
          casino-style games without the risk of real-money gambling. We bring together thousands of
          games, daily challenges, tournaments, and a thriving community — all wrapped in a premium,
          dark-themed experience designed to feel fast, fair, and fun on any device.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-card border border-line bg-bg-card p-6">
          <span className="grid size-11 place-items-center rounded-lg bg-accent/15 text-accent-soft">
            <Target size={22} aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-lg font-semibold text-text">Our Mission</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            To deliver world-class casino entertainment that is social, safe, and endlessly fun —
            giving everyone the thrill of the game with none of the financial risk.
          </p>
        </div>
        <div className="rounded-card border border-line bg-bg-card p-6">
          <span className="grid size-11 place-items-center rounded-lg bg-accent/15 text-accent-soft">
            <Compass size={22} aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-lg font-semibold text-text">Our Vision</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            To become the most loved social casino in the world — a destination where millions of
            players come to play, compete, and connect every single day.
          </p>
        </div>
      </section>

      {/* Why we exist */}
      <section className="space-y-4">
        <SectionHeading>Why SUPREX was created</SectionHeading>
        <p className="max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
          We started SUPREX because casino games are genuinely fun — but the stress and risk of
          real-money gambling shouldn&rsquo;t be the price of admission. By focusing on social play
          with virtual currencies, we keep the excitement, the strategy, and the community, while
          removing the pressure. The result is entertainment you can enjoy responsibly, any time.
        </p>
      </section>

      {/* Core values */}
      <section className="space-y-5">
        <SectionHeading sub="The principles that guide every game we ship.">Core values</SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ Icon, title, text }) => (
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

      {/* Platform highlights */}
      <section className="space-y-5">
        <SectionHeading sub="What makes the SUPREX experience special.">Platform highlights</SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ Icon, title, text }) => (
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

      {/* Commitment */}
      <section className="relative overflow-hidden rounded-card border border-line bg-bg-card p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-0 h-full w-72 bg-accent/15 blur-3xl"
        />
        <div className="relative max-w-3xl">
          <h2 className="text-xl font-semibold text-text sm:text-2xl">
            Our commitment to player experience
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
            Great entertainment is also responsible entertainment. We design with player wellbeing
            in mind — clear controls, spending limits, self-exclusion tools, and 24/7 support are
            built in, not bolted on. We&rsquo;re committed to a platform that&rsquo;s fair, secure,
            and genuinely enjoyable for the long run.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to={ROUTES.RESPONSIBLE_GAMING}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg-chip px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
            >
              <ShieldCheck size={16} aria-hidden="true" /> Responsible Gaming
            </Link>
            <Link
              to={ROUTES.HELP_CENTER}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg-chip px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
            >
              Help Center
            </Link>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="space-y-5">
        <SectionHeading sub="Where we're headed next.">Future roadmap &amp; growth vision</SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {ROADMAP.map(({ phase, title, text }) => (
            <div key={phase} className="rounded-card border border-line bg-bg-card p-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent-soft">
                <Rocket size={12} aria-hidden="true" /> {phase}
              </span>
              <h3 className="mt-3 text-base font-semibold text-text">{title}</h3>
              <p className="mt-1 text-sm text-text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-card border border-line bg-bg-card p-6 text-center sm:p-8">
        <h2 className="text-lg font-semibold text-text sm:text-xl">Ready to play?</h2>
        <p className="mt-1 text-sm text-text-muted">
          Jump into thousands of games and see what SUPREX is all about.
        </p>
        <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Explore Games
          </Link>
          <Link
            to={ROUTES.CONTACT}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-bg-chip px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
