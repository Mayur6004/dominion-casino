import { Link } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  LifeBuoy,
  Mail,
  MessageCircle,
  MessagesSquare,
  ScaleIcon,
  ShieldHalf,
} from 'lucide-react';
import ContactForm from '@/components/common/ContactForm.jsx';
import { ROUTES } from '@/constants/routes.js';

const CONTACT_INFO = [
  { title: 'Customer Support', email: 'support@suprex.com', Icon: LifeBuoy },
  { title: 'Business Inquiries', email: 'business@suprex.com', Icon: Briefcase },
  { title: 'Compliance', email: 'compliance@suprex.com', Icon: ScaleIcon },
  { title: 'Responsible Gaming', email: 'responsiblegaming@suprex.com', Icon: ShieldHalf },
];

const CHANNELS = [
  {
    title: 'Email Support',
    description: 'Send us a detailed message and we’ll reply within 24 hours.',
    Icon: Mail,
    action: { label: 'Email Us', href: 'mailto:support@suprex.com' },
  },
  {
    title: 'Live Chat',
    description: 'Chat with a support agent in real time, around the clock.',
    Icon: MessageCircle,
    action: { label: 'Start Chat', to: ROUTES.LIVE_SUPPORT },
  },
  {
    title: 'Discord Community',
    description: 'Join the community for updates, events, and peer help.',
    Icon: MessagesSquare,
    action: { label: 'Join Discord', href: 'https://discord.com', external: true },
  },
  {
    title: 'Help Center',
    description: 'Browse FAQs and guides for instant self-service answers.',
    Icon: LifeBuoy,
    action: { label: 'Visit Help Center', to: ROUTES.HELP_CENTER },
  },
];

const RESPONSE_TIMES = [
  { channel: 'Live Chat', time: 'Within minutes' },
  { channel: 'Email Support', time: '24 hours' },
  { channel: 'Business Inquiry', time: '2–3 business days' },
  { channel: 'Compliance', time: '3–5 business days' },
];

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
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
          Contact Us
        </h1>
        <p className="mt-3 text-sm text-text-muted sm:text-base">
          Our support team is here to help you 24/7.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact info card ───────────────────────── */

function ContactInfoCard({ title, email, Icon }) {
  return (
    <article className="flex items-start gap-3 rounded-card border border-line bg-bg-card p-5 transition-colors hover:border-accent/50">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-soft">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-text">{title}</h3>
        <a
          href={`mailto:${email}`}
          className="mt-0.5 block truncate text-sm text-text-muted transition-colors hover:text-accent-soft"
        >
          {email}
        </a>
      </div>
    </article>
  );
}

/* ───────────────────────── Support channel card ───────────────────────── */

function ChannelCard({ title, description, Icon, action }) {
  const btnClass =
    'mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-bg-chip px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated';

  return (
    <article className="flex flex-col rounded-card border border-line bg-bg-card p-5 transition-colors hover:border-accent/50">
      <span className="mb-4 grid size-11 place-items-center rounded-lg bg-accent/15 text-accent-soft">
        <Icon size={22} aria-hidden="true" />
      </span>
      <h3 className="text-base font-semibold text-text">{title}</h3>
      <p className="mt-1 flex-1 text-sm text-text-muted">{description}</p>
      {action.to ? (
        <Link to={action.to} className={btnClass}>
          {action.label}
        </Link>
      ) : (
        <a
          href={action.href}
          className={btnClass}
          {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {action.label}
        </a>
      )}
    </article>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12">
      <Hero />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Form */}
        <section className="rounded-card border border-line bg-bg-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-text sm:text-2xl">Send us a message</h2>
          <p className="mt-1 text-sm text-text-muted">
            Fill out the form and our team will get back to you as soon as possible.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </section>

        {/* Contact info */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-text sm:text-2xl">Reach the right team</h2>
            <p className="mt-1 text-sm text-text-muted">
              Email the department that best fits your question.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {CONTACT_INFO.map((c) => (
              <ContactInfoCard key={c.title} {...c} />
            ))}
          </div>
        </section>
      </div>

      {/* Support channels */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-text sm:text-2xl">Support channels</h2>
          <p className="mt-1 text-sm text-text-muted">Choose the way that works best for you.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((c) => (
            <ChannelCard key={c.title} {...c} />
          ))}
        </div>
      </section>

      {/* Response times */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-text sm:text-2xl">Expected response times</h2>
          <p className="mt-1 text-sm text-text-muted">
            Typical turnaround for each support channel.
          </p>
        </div>
        <div className="overflow-hidden rounded-card border border-line bg-bg-card">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-text-muted">
                <th scope="col" className="px-5 py-3 font-medium">
                  Channel
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Response Time
                </th>
              </tr>
            </thead>
            <tbody>
              {RESPONSE_TIMES.map((row) => (
                <tr key={row.channel} className="border-b border-line/60 last:border-0">
                  <th scope="row" className="px-5 py-3 font-medium text-text">
                    {row.channel}
                  </th>
                  <td className="px-5 py-3 text-text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-accent-soft" aria-hidden="true" />
                      {row.time}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
