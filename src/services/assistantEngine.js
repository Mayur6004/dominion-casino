import { NAV_TARGETS, TOPICS } from '@/data/assistantKnowledge.js';
import { ROUTES } from '@/constants/routes.js';

/**
 * SUPREX AI Assistant — local reasoning engine.
 *
 * This is a deterministic, privacy-safe NLP layer that runs entirely in the
 * browser against the app's real data (games, challenges, users, role). It needs
 * no API key and ships no secrets — important, since this is a static frontend.
 *
 * ── Swapping in a real LLM/RAG backend ──────────────────────────────────────
 * `generateReply` is the single seam. To use a hosted model, make this function
 * `async` and POST { message, context, history } to YOUR backend, which holds the
 * API key, runs retrieval over data/assistantKnowledge.js, and returns the same
 * reply shape below. The UI already awaits replies, so nothing else changes.
 *
 * Reply shape:
 *   { text, chips?, list?, navigateTo?, navigateLabel?, walletAction?, escalate? }
 *     chips:  [{ label, send?, to?, walletAction? }]  — suggested follow-up buttons
 *     list:   [{ title, meta }]                       — structured rows (games, etc.)
 *     navigateTo / navigateLabel                      — auto smart-navigation
 *     walletAction                                    — open the wallet modal
 *     escalate                                        — render support escalation cards
 */

const norm = (s) => (s || '').toLowerCase().trim();

const NAV_VERBS =
  /(take me to|go to|navigate to|bring me to|open up|^open |show me the|show my|jump to|head to)/;

const GREETING_RE = /^(hi|hey|hello|yo|sup|good (morning|afternoon|evening)|howdy)\b/;
const THANKS_RE = /\b(thanks|thank you|thx|cheers|appreciate)\b/;
const SUPPORT_RE =
  /\b(human|agent|representative|real person|talk to (someone|support)|contact support|raise a ticket|support team|escalate)\b/;

/* ───────────────────────── helpers ───────────────────────── */

function visibleByRole(items, isAdmin) {
  const role = isAdmin ? 'admin' : 'player';
  return items.filter((i) => !i.roles || i.roles.includes(role));
}

function matchNavTarget(message, isAdmin) {
  const targets = visibleByRole(NAV_TARGETS, isAdmin);
  let best = null;
  for (const t of targets) {
    for (const key of t.keys) {
      if (message.includes(key) && (!best || key.length > best.keyLen)) {
        best = { target: t, keyLen: key.length };
      }
    }
  }
  return best?.target || null;
}

function scoreTopic(topic, message) {
  let score = 0;
  for (const key of topic.keys) {
    if (message.includes(key)) score += key.includes(' ') ? key.length : key.length / 2;
  }
  return score;
}

function matchTopic(message, isAdmin) {
  const topics = visibleByRole(TOPICS, isAdmin);
  let best = null;
  for (const t of topics) {
    const score = scoreTopic(t, message);
    if (score > 0 && (!best || score > best.score)) best = { topic: t, score };
  }
  return best;
}

const ESCALATION_CHIPS = [
  { label: 'Contact Support', to: ROUTES.CONTACT },
  { label: 'Live Chat', to: ROUTES.LIVE_SUPPORT },
  { label: 'Email Support', to: 'mailto:support@suprex.com' },
];

/* ───────────────────────── dynamic enrichment ─────────────────────────
 * Topics flagged with `dynamic` get live data folded into the reply. */

function enrich(topic, ctx, message) {
  const { games = [], challenges = [], users = [] } = ctx;

  switch (topic.dynamic) {
    case 'challenges': {
      const list = challenges.slice(0, 4).map((c) => ({
        title: c.title,
        meta: `Prize ${formatCoins(c.prize)} · ${c.expires}`,
      }));
      return { list, chips: [{ label: 'Open Challenges', to: ROUTES.CHALLENGES }] };
    }
    case 'recommend': {
      const top = [...games].sort((a, b) => b.rating - a.rating).slice(0, 4).map((g) => ({
        title: g.title,
        meta: `${cap(g.genre)} · ★ ${g.rating} · RTP ${g.rtp}%`,
      }));
      return { list: top, chips: [{ label: 'Browse all games', to: ROUTES.HOME }] };
    }
    case 'rtp': {
      const found = games.find((g) => message.includes(norm(g.title)));
      if (found) {
        return {
          text: `${found.title} has an RTP of ${found.rtp}% and a player rating of ★ ${found.rating}. It's a ${found.genre} game by ${found.provider}.`,
          chips: [{ label: 'Find more games', to: ROUTES.HOME }],
        };
      }
      const high = [...games].sort((a, b) => b.rtp - a.rtp).slice(0, 4).map((g) => ({
        title: g.title,
        meta: `RTP ${g.rtp}% · ${g.provider}`,
      }));
      return { list: high };
    }
    case 'providers': {
      const names = [...new Set(games.map((g) => g.provider))].slice(0, 6);
      return {
        text: `We feature games from studios like ${names.join(', ')}.`,
        chips: [{ label: 'Browse providers', to: ROUTES.PROVIDERS }],
      };
    }
    case 'admin-analytics': {
      const players = users.filter((u) => u.role !== 'admin').length;
      const admins = users.filter((u) => u.role === 'admin').length;
      const banned = users.filter((u) => u.banned).length;
      const topGame = [...games].sort((a, b) => b.rating - a.rating)[0];
      return {
        list: [
          { title: 'Total users', meta: String(users.length) },
          { title: 'Players', meta: String(players) },
          { title: 'Admins', meta: String(admins) },
          { title: 'Banned accounts', meta: String(banned) },
          { title: 'Active challenges', meta: String(challenges.length) },
          { title: 'Top-rated game', meta: topGame ? `${topGame.title} (★ ${topGame.rating})` : '—' },
        ],
        chips: [{ label: 'Open Dashboard', to: ROUTES.ADMIN }],
      };
    }
    case 'admin-users': {
      const players = users.filter((u) => u.role !== 'admin').length;
      const banned = users.filter((u) => u.banned).length;
      return {
        text: `You currently have ${users.length} accounts — ${players} players and ${banned} banned. In User Management you can change roles or ban/unban any account.`,
        chips: [{ label: 'Open User Management', to: ROUTES.ADMIN_USERS }],
      };
    }
    default:
      return {};
  }
}

function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ') : s;
}

export function formatCoins(n) {
  if (n == null) return '—';
  return `${Number(n).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })} SC`;
}

/* ───────────────────────── public API ───────────────────────── */

/** Personalized opening message. */
export function getGreeting(ctx) {
  const { user, isAdmin, challenges = [] } = ctx;
  const name = user?.username ? cap(user.username) : null;

  if (isAdmin) {
    return name
      ? `👋 Welcome back, ${name}. I'm your SUPREX AI Assistant — ask me about users, games, challenges, or platform analytics, and I can navigate you anywhere in the admin panel.`
      : `👋 Welcome to the SUPREX AI Assistant. I can help with user management, game and challenge setup, and platform analytics.`;
  }

  const extra = challenges.length
    ? ` You have ${challenges.length} active challenge${challenges.length === 1 ? '' : 's'} to explore.`
    : '';
  return name
    ? `👋 Welcome back, ${name}!${extra} I'm your SUPREX AI Assistant — ask me anything about your account, wallet, games, or rewards.`
    : `👋 Welcome to the SUPREX AI Assistant. I can help with account support, deposits & withdrawals, games, challenges, and more.`;
}

/**
 * Core reply generator. Synchronous today; swap the body for an async backend
 * call to plug in a real LLM (see file header).
 *
 * @param {string} message
 * @param {{ user?: object, isAdmin?: boolean, users?: array, games?: array, challenges?: array }} ctx
 * @returns {{ text: string } & object}
 */
export function generateReply(message, ctx = {}) {
  const raw = message || '';
  const m = norm(raw);
  const isAdmin = !!ctx.isAdmin;

  if (!m) {
    return { text: "I didn't catch that — could you rephrase?" };
  }

  // Greetings & pleasantries
  if (GREETING_RE.test(m)) {
    return {
      text: `${getGreeting(ctx)}`,
    };
  }
  if (THANKS_RE.test(m) && m.length < 30) {
    return { text: "You're welcome! Is there anything else I can help with? 😊" };
  }

  // Explicit support escalation request
  if (SUPPORT_RE.test(m)) {
    return {
      text: 'No problem — I can connect you with our support team. How would you like to reach us?',
      escalate: true,
      chips: ESCALATION_CHIPS,
    };
  }

  // Smart navigation (explicit verbs take priority)
  if (NAV_VERBS.test(m)) {
    const target = matchNavTarget(m, isAdmin);
    if (target) {
      if (target.action === 'wallet') {
        return { text: 'Opening your wallet now. 💰', walletAction: true };
      }
      return {
        text: `Sure — taking you to ${target.label} now.`,
        navigateTo: target.to,
        navigateLabel: target.label,
      };
    }
  }

  // Topic / knowledge match
  const topicMatch = matchTopic(m, isAdmin);

  // A bare nav keyword (no verb) only wins if no real topic is a better fit
  const navTarget = matchNavTarget(m, isAdmin);

  if (topicMatch && (!navTarget || topicMatch.score >= 6)) {
    const { topic } = topicMatch;
    const extra = topic.dynamic ? enrich(topic, ctx, m) : {};
    const chips = [];
    if (extra.chips) chips.push(...extra.chips);
    else if (topic.action === 'wallet') chips.push({ label: 'Open Wallet', walletAction: true });
    else if (topic.to) chips.push({ label: `Open ${topic.title}`, to: topic.to });
    if (topic.followUps) topic.followUps.forEach((f) => chips.push({ label: f, send: f }));

    return {
      text: extra.text || topic.answer,
      ...(extra.list ? { list: extra.list } : {}),
      ...(chips.length ? { chips } : {}),
    };
  }

  // Bare navigation keyword fallback
  if (navTarget) {
    if (navTarget.action === 'wallet') {
      return {
        text: 'Want to open your wallet?',
        chips: [{ label: 'Open Wallet', walletAction: true }],
      };
    }
    return {
      text: `Looking for ${navTarget.label}? I can take you there.`,
      chips: [{ label: `Go to ${navTarget.label}`, to: navTarget.to }],
    };
  }

  // Fallback → offer escalation
  return {
    text:
      "I'm not totally sure about that one yet. You can rephrase, or I can connect you with a human from our support team.",
    escalate: true,
    chips: ESCALATION_CHIPS,
  };
}
