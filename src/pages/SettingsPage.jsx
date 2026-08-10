import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Bell,
  Globe,
  LifeBuoy,
  Link2,
  Lock,
  LogOut,
  Mail,
  Smartphone,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  User,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';
import { ROUTES } from '@/constants/routes.js';

const SECTIONS = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'responsible', label: 'Responsible Gaming', icon: LifeBuoy },
  { id: 'connections', label: 'Connections', icon: Link2 },
  { id: 'privacy', label: 'Privacy', icon: Lock },
  { id: 'danger', label: 'Account Management', icon: AlertTriangle },
];

const DEFAULTS = {
  preferences: {
    theme: 'dark',
    sounds: true,
    animations: true,
    reducedMotion: false,
    autoplay: false,
    gameView: 'grid',
    numberFormat: 'standard',
    language: 'en',
    timezone: 'auto',
  },
  notifications: {
    promotions: { email: true, push: true },
    rewards: { email: true, push: true },
    races: { email: false, push: true },
    security: { email: true, push: true },
    newsletter: { email: false, push: false },
  },
  responsible: {
    dailyTimeLimit: 'none',
    realityCheck: '60',
    dailyCoinLimit: 'none',
    breakMode: false,
  },
  privacy: {
    profileVisibility: 'public',
    leaderboard: true,
    personalizedOffers: true,
    shareActivity: false,
  },
  security: {
    twoFactor: false,
    loginAlerts: true,
  },
};

const NOTIFICATION_ROWS = [
  { key: 'promotions', title: 'Promotions & offers', desc: 'Bonuses, match offers and limited drops.' },
  { key: 'rewards', title: 'Rewards & bonuses', desc: 'Daily/weekly rewards, VIP perks, free spins.' },
  { key: 'races', title: 'Weekly races & tournaments', desc: 'Leaderboard standings and race results.' },
  { key: 'security', title: 'Account & security', desc: 'Sign-ins, password changes and alerts.' },
  { key: 'newsletter', title: 'Product newsletter', desc: 'New games and feature announcements.' },
];

/* ───────────────────────── primitives ───────────────────────── */

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft ${
        checked ? 'bg-accent' : 'border border-line bg-bg-chip'
      }`}
    >
      <span
        className={`inline-block size-4 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

function Row({ title, desc, children }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line/60 py-4 last:border-0 last:pb-0">
      <div className="min-w-0">
        <p className="text-sm font-medium text-text">{title}</p>
        {desc && <p className="mt-0.5 text-xs text-text-muted">{desc}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Card({ title, desc, children }) {
  return (
    <section className="rounded-card border border-line bg-bg-card p-6 md:p-7">
      <header>
        <h2 className="text-lg font-semibold text-text">{title}</h2>
        {desc && <p className="mt-1 text-sm text-text-muted">{desc}</p>}
      </header>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const fieldClass =
  'h-11 w-full rounded-lg border border-line bg-bg-chip px-3 text-sm text-text outline-none transition-colors focus:ring-1 focus:ring-accent';

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-text-muted">{label}</span>
      {children}
    </label>
  );
}

function Select({ value, onChange, options, ariaLabel }) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${fieldClass} cursor-pointer pr-8 sm:w-48`}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-bg-elevated">
          {o.label}
        </option>
      ))}
    </select>
  );
}

function PrimaryButton({ children, ...props }) {
  return (
    <button
      type="button"
      className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
      {...props}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, ...props }) {
  return (
    <button
      type="button"
      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-bg-chip px-4 text-sm font-semibold text-text transition-colors hover:bg-bg-elevated"
      {...props}
    >
      {children}
    </button>
  );
}

/* ───────────────────────── sections ───────────────────────── */

function AccountSection({ currentUser, toast }) {
  const [form, setForm] = useState({
    username: currentUser?.username || '',
    email: currentUser?.email || '',
    fullName: '',
    phone: '',
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <Card title="Account" desc="Your basic account information used across DOMINION.">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Username">
          <input className={fieldClass} value={form.username} onChange={set('username')} />
        </Field>
        <Field label="Email address">
          <input className={fieldClass} type="email" value={form.email} onChange={set('email')} />
        </Field>
        <Field label="Full name">
          <input className={fieldClass} value={form.fullName} onChange={set('fullName')} placeholder="Devon Lane" />
        </Field>
        <Field label="Phone number">
          <input className={fieldClass} value={form.phone} onChange={set('phone')} placeholder="+1 (123) 456-7890" />
        </Field>
      </div>
      <div className="mt-6 flex items-center justify-end gap-3">
        <PrimaryButton onClick={() => toast('Account details saved')}>Save changes</PrimaryButton>
      </div>
    </Card>
  );
}

function SecuritySection({ settings, setGroup, toast }) {
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const set = (k) => (e) => setPw((p) => ({ ...p, [k]: e.target.value }));

  const changePassword = () => {
    if (!pw.current || !pw.next) return toast('Enter your current and new password');
    if (pw.next.length < 8) return toast('New password must be at least 8 characters');
    if (pw.next !== pw.confirm) return toast('New passwords do not match');
    setPw({ current: '', next: '', confirm: '' });
    toast('Password updated');
  };

  return (
    <div className="space-y-6">
      <Card title="Password" desc="Use at least 8 characters with a mix of letters and numbers.">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Field label="Current password">
            <input className={fieldClass} type="password" value={pw.current} onChange={set('current')} autoComplete="current-password" />
          </Field>
          <Field label="New password">
            <input className={fieldClass} type="password" value={pw.next} onChange={set('next')} autoComplete="new-password" />
          </Field>
          <Field label="Confirm new password">
            <input className={fieldClass} type="password" value={pw.confirm} onChange={set('confirm')} autoComplete="new-password" />
          </Field>
        </div>
        <div className="mt-6 flex justify-end">
          <PrimaryButton onClick={changePassword}>Update password</PrimaryButton>
        </div>
      </Card>

      <Card title="Two-factor & alerts" desc="Add an extra layer of protection to your account.">
        <Row title="Two-factor authentication" desc="Require a one-time code at sign-in.">
          <Toggle
            label="Two-factor authentication"
            checked={settings.security.twoFactor}
            onChange={(v) => {
              setGroup('security', { twoFactor: v });
              toast(v ? 'Two-factor authentication enabled' : 'Two-factor authentication disabled');
            }}
          />
        </Row>
        <Row title="Login alerts" desc="Email me about new or unusual sign-ins.">
          <Toggle
            label="Login alerts"
            checked={settings.security.loginAlerts}
            onChange={(v) => {
              setGroup('security', { loginAlerts: v });
              toast('Security preferences updated');
            }}
          />
        </Row>
        <Row title="Active sessions" desc="This device · last active just now.">
          <GhostButton onClick={() => toast('Signed out of other sessions')}>
            <LogOut size={15} /> Sign out others
          </GhostButton>
        </Row>
      </Card>
    </div>
  );
}

function PreferencesSection({ settings, setGroup, toast }) {
  const p = settings.preferences;
  const update = (patch, msg = 'Preferences updated') => {
    setGroup('preferences', patch);
    toast(msg);
  };
  return (
    <Card title="Preferences" desc="Personalize how DOMINION looks and behaves.">
      <Row title="Theme" desc="Currently optimized for dark mode.">
        <Select
          ariaLabel="Theme"
          value={p.theme}
          onChange={(v) => update({ theme: v })}
          options={[
            { value: 'dark', label: 'Dark' },
            { value: 'system', label: 'System' },
          ]}
        />
      </Row>
      <Row title="Language" desc="Display language for the interface.">
        <Select
          ariaLabel="Language"
          value={p.language}
          onChange={(v) => update({ language: v })}
          options={[
            { value: 'en', label: 'English' },
            { value: 'es', label: 'Español' },
            { value: 'pt', label: 'Português' },
            { value: 'fr', label: 'Français' },
          ]}
        />
      </Row>
      <Row title="Default game view" desc="How game libraries are displayed.">
        <Select
          ariaLabel="Default game view"
          value={p.gameView}
          onChange={(v) => update({ gameView: v })}
          options={[
            { value: 'grid', label: 'Grid' },
            { value: 'list', label: 'List' },
          ]}
        />
      </Row>
      <Row title="Sound effects" desc="Play sounds for wins and interactions.">
        <Toggle label="Sound effects" checked={p.sounds} onChange={(v) => update({ sounds: v })} />
      </Row>
      <Row title="Animations" desc="Show motion and celebratory effects.">
        <Toggle label="Animations" checked={p.animations} onChange={(v) => update({ animations: v })} />
      </Row>
      <Row title="Reduced motion" desc="Minimize movement for accessibility.">
        <Toggle
          label="Reduced motion"
          checked={p.reducedMotion}
          onChange={(v) => update({ reducedMotion: v })}
        />
      </Row>
    </Card>
  );
}

function NotificationsSection({ settings, setSettings, toast }) {
  const setNotif = (cat, channel, val) => {
    setSettings((s) => ({
      ...s,
      notifications: { ...s.notifications, [cat]: { ...s.notifications[cat], [channel]: val } },
    }));
    toast('Notification preferences updated');
  };

  return (
    <Card title="Notifications" desc="Choose what we contact you about and how.">
      <div className="mb-2 hidden grid-cols-[1fr_auto_auto] items-center gap-x-8 px-1 text-xs font-medium uppercase tracking-wide text-text-dim sm:grid">
        <span />
        <span className="flex items-center gap-1.5"><Mail size={13} /> Email</span>
        <span className="flex items-center gap-1.5"><Smartphone size={13} /> Push</span>
      </div>
      {NOTIFICATION_ROWS.map((r) => (
        <div
          key={r.key}
          className="flex items-center justify-between gap-4 border-b border-line/60 py-4 last:border-0"
        >
          <div className="min-w-0">
            <p className="text-sm font-medium text-text">{r.title}</p>
            <p className="mt-0.5 text-xs text-text-muted">{r.desc}</p>
          </div>
          <div className="flex shrink-0 items-center gap-8">
            <Toggle
              label={`${r.title} email`}
              checked={settings.notifications[r.key].email}
              onChange={(v) => setNotif(r.key, 'email', v)}
            />
            <Toggle
              label={`${r.title} push`}
              checked={settings.notifications[r.key].push}
              onChange={(v) => setNotif(r.key, 'push', v)}
            />
          </div>
        </div>
      ))}
    </Card>
  );
}

function ResponsibleSection({ settings, setGroup, toast }) {
  const r = settings.responsible;
  const update = (patch, msg = 'Limits updated') => {
    setGroup('responsible', patch);
    toast(msg);
  };
  return (
    <div className="space-y-6">
      <Card title="Responsible gaming" desc="Stay in control. DOMINION is for entertainment with virtual coins only.">
        <Row title="Daily play-time limit" desc="Get reminded when you reach your limit.">
          <Select
            ariaLabel="Daily play-time limit"
            value={r.dailyTimeLimit}
            onChange={(v) => update({ dailyTimeLimit: v })}
            options={[
              { value: 'none', label: 'No limit' },
              { value: '60', label: '1 hour' },
              { value: '120', label: '2 hours' },
              { value: '240', label: '4 hours' },
            ]}
          />
        </Row>
        <Row title="Reality check" desc="Show a session-time reminder at this interval.">
          <Select
            ariaLabel="Reality check interval"
            value={r.realityCheck}
            onChange={(v) => update({ realityCheck: v })}
            options={[
              { value: '30', label: 'Every 30 min' },
              { value: '60', label: 'Every 60 min' },
              { value: '120', label: 'Every 2 hours' },
              { value: 'off', label: 'Off' },
            ]}
          />
        </Row>
        <Row title="Daily coin spend limit" desc="Cap how many coins you use per day.">
          <Select
            ariaLabel="Daily coin spend limit"
            value={r.dailyCoinLimit}
            onChange={(v) => update({ dailyCoinLimit: v })}
            options={[
              { value: 'none', label: 'No limit' },
              { value: '10000', label: '10,000' },
              { value: '50000', label: '50,000' },
              { value: '100000', label: '100,000' },
            ]}
          />
        </Row>
      </Card>

      <Card title="Take a break" desc="Temporarily pause your account when you need time away.">
        <Row title="Cooling-off mode" desc="Hide promotions and pause notifications.">
          <Toggle
            label="Cooling-off mode"
            checked={r.breakMode}
            onChange={(v) => update({ breakMode: v }, v ? 'Cooling-off mode on' : 'Cooling-off mode off')}
          />
        </Row>
        <Row title="Self-exclusion" desc="Lock your account for a fixed period.">
          <GhostButton onClick={() => toast('Self-exclusion request started')}>Request</GhostButton>
        </Row>
      </Card>
    </div>
  );
}

function ConnectionsSection({ toast }) {
  const items = [
    { name: 'ClubGG', desc: 'Linked · XXXX-XX89', connected: true },
    { name: 'Google', desc: 'Sign in faster with Google.', connected: false },
    { name: 'Discord', desc: 'Connect to join the community.', connected: false },
  ];
  return (
    <Card title="Connections" desc="Manage linked accounts and integrations.">
      {items.map((it) => (
        <Row key={it.name} title={it.name} desc={it.desc}>
          {it.connected ? (
            <GhostButton onClick={() => toast(`${it.name} disconnected`)}>Disconnect</GhostButton>
          ) : (
            <PrimaryButton onClick={() => toast(`${it.name} connected`)}>Connect</PrimaryButton>
          )}
        </Row>
      ))}
    </Card>
  );
}

function PrivacySection({ settings, setGroup, toast }) {
  const pv = settings.privacy;
  const update = (patch, msg = 'Privacy settings updated') => {
    setGroup('privacy', patch);
    toast(msg);
  };
  return (
    <Card title="Privacy" desc="Control your visibility and how your data is used.">
      <Row title="Profile visibility" desc="Who can see your player profile.">
        <Select
          ariaLabel="Profile visibility"
          value={pv.profileVisibility}
          onChange={(v) => update({ profileVisibility: v })}
          options={[
            { value: 'public', label: 'Public' },
            { value: 'friends', label: 'Friends only' },
            { value: 'private', label: 'Private' },
          ]}
        />
      </Row>
      <Row title="Show on leaderboards" desc="Display your username in race rankings.">
        <Toggle label="Show on leaderboards" checked={pv.leaderboard} onChange={(v) => update({ leaderboard: v })} />
      </Row>
      <Row title="Personalized offers" desc="Use my activity to tailor promotions.">
        <Toggle
          label="Personalized offers"
          checked={pv.personalizedOffers}
          onChange={(v) => update({ personalizedOffers: v })}
        />
      </Row>
      <Row title="Share gameplay activity" desc="Let friends see what you're playing.">
        <Toggle label="Share gameplay activity" checked={pv.shareActivity} onChange={(v) => update({ shareActivity: v })} />
      </Row>
      <Row title="Download my data" desc="Export a copy of your account data.">
        <GhostButton onClick={() => toast('Data export requested')}>Request export</GhostButton>
      </Row>
    </Card>
  );
}

function DangerSection({ logout, navigate, toast }) {
  const signOutEverywhere = () => {
    toast('Signed out of all devices');
    logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };
  return (
    <section className="rounded-card border border-promo-red/40 bg-bg-card p-6 md:p-7">
      <header className="flex items-center gap-2">
        <AlertTriangle size={18} className="text-promo-red" />
        <h2 className="text-lg font-semibold text-text">Account management</h2>
      </header>
      <p className="mt-1 text-sm text-text-muted">Irreversible and high-impact account actions.</p>
      <div className="mt-5">
        <Row title="Sign out everywhere" desc="End all active sessions on every device.">
          <GhostButton onClick={signOutEverywhere}>
            <LogOut size={15} /> Sign out
          </GhostButton>
        </Row>
        <Row title="Deactivate account" desc="Temporarily disable your account.">
          <GhostButton onClick={() => toast('Account deactivation requested')}>Deactivate</GhostButton>
        </Row>
        <Row title="Delete account" desc="Permanently remove your account and data.">
          <button
            type="button"
            onClick={() => toast('Account deletion requested')}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-promo-red/15 px-4 text-sm font-semibold text-promo-red transition-colors hover:bg-promo-red/25"
          >
            <Trash2 size={15} /> Delete account
          </button>
        </Row>
      </div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function SettingsPage() {
  const { currentUser, logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [active, setActive] = useState('account');
  const [settings, setSettings] = useLocalStorage('dominion:settings', DEFAULTS);

  const setGroup = (group, patch) =>
    setSettings((s) => ({ ...s, [group]: { ...s[group], ...patch } }));

  const renderSection = () => {
    switch (active) {
      case 'account':
        return <AccountSection currentUser={currentUser} toast={toast} />;
      case 'security':
        return <SecuritySection settings={settings} setGroup={setGroup} toast={toast} />;
      case 'preferences':
        return <PreferencesSection settings={settings} setGroup={setGroup} toast={toast} />;
      case 'notifications':
        return <NotificationsSection settings={settings} setSettings={setSettings} toast={toast} />;
      case 'responsible':
        return <ResponsibleSection settings={settings} setGroup={setGroup} toast={toast} />;
      case 'connections':
        return <ConnectionsSection toast={toast} />;
      case 'privacy':
        return <PrivacySection settings={settings} setGroup={setGroup} toast={toast} />;
      case 'danger':
        return <DangerSection logout={logout} navigate={navigate} toast={toast} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-base-runner text-[40px] capitalize leading-none text-white sm:text-[52px] lg:text-[56px]">
          Settings
        </h1>
        <p className="text-sm text-text-muted">
          Manage your account, security, preferences and notifications.
        </p>
      </header>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Section nav */}
        <nav className="lg:w-64 lg:shrink-0">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible lg:pb-0">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              const isActive = active === s.id;
              const danger = s.id === 'danger';
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(s.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-bg-chip text-text ring-1 ring-line'
                      : 'text-text-muted hover:bg-bg-chip/60 hover:text-text'
                  } ${danger && isActive ? 'text-promo-red' : ''}`}
                >
                  <Icon size={17} className={danger ? 'text-promo-red' : isActive ? 'text-accent-soft' : ''} />
                  {s.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Content */}
        <div className="min-w-0 flex-1">{renderSection()}</div>
      </div>
    </div>
  );
}
