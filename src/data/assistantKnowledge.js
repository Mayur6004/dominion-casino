import { ROUTES } from '@/constants/routes.js';

/**
 * Knowledge base for the SUPREX AI Assistant.
 *
 * Everything the assistant "knows" lives here as plain data so it can be edited
 * without touching engine logic — and so a future RAG/LLM backend can ingest the
 * same source of truth. See services/assistantEngine.js for how it's consumed.
 */

/* ───────────────────────── Navigation map ─────────────────────────
 * Smart-navigation targets. `keys` are aliases matched against the user's
 * message. `action: 'wallet'` opens the wallet modal instead of routing.
 * `roles` restricts a target to player/admin (omit = everyone). */
export const NAV_TARGETS = [
  { label: 'Home', to: ROUTES.HOME, keys: ['home', 'dashboard', 'lobby'] },
  { label: 'Games', to: ROUTES.HOME, keys: ['games', 'game lobby', 'casino', 'play'] },
  { label: 'Slots', to: ROUTES.SLOTS, keys: ['slots', 'slot'] },
  { label: 'Live Casino', to: ROUTES.LIVE_CASINO, keys: ['live casino', 'live dealer', 'live dealers'] },
  { label: 'Challenges', to: ROUTES.CHALLENGES, keys: ['challenges', 'challenge'] },
  { label: 'VIP & Rewards', to: ROUTES.VIP_REWARDS, keys: ['vip', 'rewards', 'loyalty'] },
  { label: 'Weekly Races', to: ROUTES.WEEKLY_RACES, keys: ['races', 'weekly races', 'race'] },
  { label: 'Leaderboard', to: ROUTES.LEADERBOARD, keys: ['leaderboard', 'rankings'] },
  { label: 'Providers', to: ROUTES.PROVIDERS, keys: ['providers', 'studios'] },
  { label: 'Affiliate', to: ROUTES.AFFILIATE, keys: ['affiliate', 'refer', 'referral'] },
  { label: 'Buy Coins', to: ROUTES.BUY_COINS, keys: ['buy coins', 'buy', 'store', 'shop', 'top up'] },
  { label: 'Wallet', action: 'wallet', keys: ['wallet', 'balance', 'my coins'] },
  { label: 'Profile', to: ROUTES.PROFILE, keys: ['profile', 'my account'] },
  { label: 'Settings', to: ROUTES.SETTINGS, keys: ['settings', 'preferences'] },
  { label: 'Help Center', to: ROUTES.HELP_CENTER, keys: ['help center', 'help'] },
  { label: 'Contact Us', to: ROUTES.CONTACT, keys: ['contact', 'contact us'] },
  { label: 'Live Support', to: ROUTES.LIVE_SUPPORT, keys: ['live support', 'live chat agent'] },
  // Admin-only
  { label: 'Admin Dashboard', to: ROUTES.ADMIN, keys: ['admin dashboard', 'admin home'], roles: ['admin'] },
  { label: 'User Management', to: ROUTES.ADMIN_USERS, keys: ['user management', 'manage users', 'users'], roles: ['admin'] },
  { label: 'Game Management', to: ROUTES.ADMIN_GAMES, keys: ['game management', 'manage games'], roles: ['admin'] },
  { label: 'Challenge Management', to: ROUTES.ADMIN_CHALLENGES, keys: ['challenge management', 'manage challenges'], roles: ['admin'] },
];

/* ───────────────────────── Topic articles ─────────────────────────
 * Each topic is matched by keyword and answered with `answer`. `to` adds an
 * optional "open page" chip; `roles` restricts visibility. */
export const TOPICS = [
  // —— Player: Account & Security ——
  {
    id: 'register',
    keys: ['register', 'sign up', 'create account', 'new account', 'registration'],
    title: 'Creating an account',
    answer:
      'To create a SUPREX account, click Register, enter your email, choose a secure password, and confirm via the verification email we send you. It takes under a minute.',
    to: ROUTES.HELP_CENTER,
  },
  {
    id: 'login',
    keys: ['login', 'log in', 'cannot log in', "can't log in", 'sign in', 'locked out'],
    title: 'Login issues',
    answer:
      'If you can’t log in, double-check your email and password and make sure Caps Lock is off. Still stuck? Reset your password, or I can connect you with support.',
    to: ROUTES.LOGIN,
  },
  {
    id: 'password',
    keys: ['password reset', 'reset password', 'forgot password', 'change password'],
    title: 'Resetting your password',
    answer:
      'Go to the login page and select “Forgot Password”, enter your registered email, then follow the secure link we email you. The link expires shortly for your safety.',
    to: ROUTES.FORGOT_PASSWORD,
  },
  {
    id: 'verification',
    keys: ['verify', 'verification', 'kyc', 'verify account', 'verification status', 'identity'],
    title: 'Account verification',
    answer:
      'Verification confirms your identity to keep your account secure. Upload a clear, valid ID document and our team reviews it within 24–48 hours. Blurry or expired documents are the most common reason for rejection.',
    to: ROUTES.HELP_CENTER,
  },
  {
    id: '2fa',
    keys: ['two factor', '2fa', 'two-factor', 'authenticator', 'security code'],
    title: 'Two-factor authentication',
    answer:
      'Two-factor authentication (2FA) adds a second layer of security at login. You can enable it from your account settings using an authenticator app.',
    to: ROUTES.SETTINGS,
  },

  // —— Player: Wallet, Deposits & Withdrawals ——
  {
    id: 'deposit',
    keys: ['deposit', 'add coins', 'add funds', 'top up', 'buy coins', 'payment method'],
    title: 'Deposits',
    answer:
      'To add coins, open your Wallet or visit Buy Coins, choose a coin pack, and complete checkout. Coins are credited to your balance instantly after a successful purchase.',
    to: ROUTES.BUY_COINS,
  },
  {
    id: 'withdraw',
    keys: ['withdraw', 'withdrawal', 'cash out', 'cashout', 'payout', 'redeem'],
    title: 'Withdrawals',
    answer:
      'To withdraw, open your Wallet and choose Redeem. Most withdrawals are processed within 24 hours once your account is verified. Tip: withdrawals usually return to the same method you deposited with — which method did you use?',
    to: ROUTES.HELP_CENTER,
    followUps: ['I deposited by card', 'I deposited by crypto', 'How long do withdrawals take?'],
  },
  {
    id: 'transactions',
    keys: ['transaction', 'transaction history', 'transaction status', 'pending', 'history'],
    title: 'Transaction status & history',
    answer:
      'You can review every deposit, withdrawal, and reward in your transaction history from the Wallet. Pending transactions usually clear within a few minutes; withdrawals may take up to 24 hours.',
    action: 'wallet',
  },

  // —— Player: Challenges & Rewards ——
  {
    id: 'challenges',
    keys: ['challenge', 'challenges', 'reward', 'rewards', 'progress', 'prize'],
    title: 'Challenges & rewards',
    answer:
      'Challenges are time-limited objectives on featured games — hit the target multiplier to win the prize pool. Progress updates automatically as you play, and rewards land in your balance on completion.',
    to: ROUTES.CHALLENGES,
    dynamic: 'challenges',
  },
  {
    id: 'bonuses',
    keys: ['bonus', 'bonuses', 'promotion', 'promotions', 'active bonus', 'active bonuses', 'eligibility', 'eligible', 'wagering', 'terms and conditions', 'promo'],
    title: 'Promotions & bonuses',
    answer:
      'We run welcome offers, daily reward chests, deposit bonuses, and time-limited promotions. Eligibility and wagering terms vary per offer — always check the promo’s Terms & Conditions. Want to see what’s live right now?',
    to: ROUTES.VIP_REWARDS,
    followUps: ['How does bonus eligibility work?', 'Take me to VIP & Rewards'],
  },
  {
    id: 'vip',
    keys: ['vip', 'loyalty', 'tier', 'cashback', 'vip rewards'],
    title: 'VIP & rewards',
    answer:
      'Climb VIP tiers by playing — each tier unlocks better cashback, faster withdrawals, and exclusive rewards. Daily, weekly, and monthly reward chests are available too.',
    to: ROUTES.VIP_REWARDS,
  },

  // —— Player: Games ——
  {
    id: 'rtp',
    keys: ['rtp', 'return to player', 'odds', 'payout percentage'],
    title: 'RTP information',
    answer:
      'RTP (Return to Player) is the percentage a game theoretically pays back over time — higher is better for players. Our games range roughly from 94% to 99%. Ask me about a specific game and I’ll look up its RTP.',
    dynamic: 'rtp',
  },
  {
    id: 'recommend',
    keys: ['recommend', 'recommendation', 'what should i play', 'suggest a game', 'best game', 'popular game'],
    title: 'Game recommendations',
    answer: 'Here are a few highly-rated games you might enjoy:',
    dynamic: 'recommend',
    to: ROUTES.HOME,
  },
  {
    id: 'providers',
    keys: ['provider', 'providers', 'studio', 'made by', 'developer'],
    title: 'Game providers',
    answer:
      'We partner with top studios for our game library. You can browse games by provider on the Providers page.',
    to: ROUTES.PROVIDERS,
    dynamic: 'providers',
  },
  {
    id: 'rules',
    keys: ['game rules', 'how to play', 'rules', 'how does this game work'],
    title: 'Game rules',
    answer:
      'Each game shows its rules and paytable in the game info panel before you play. Slots are spin-to-win; table games like Blackjack and Baccarat follow standard casino rules. Want me to take you to the games?',
    to: ROUTES.HOME,
  },

  // —— Player: Responsible Gaming ——
  {
    id: 'responsible',
    keys: ['responsible gaming', 'self-exclusion', 'self exclusion', 'deposit limit', 'session limit', 'gambling problem', 'take a break', 'limits'],
    title: 'Responsible gaming',
    answer:
      'Your wellbeing comes first. You can set deposit limits, session limits, or self-exclude from your settings at any time. If you need to talk to someone, email responsiblegaming@suprex.com — we’re here to help.',
    to: ROUTES.SETTINGS,
  },

  // —— Admin topics ——
  {
    id: 'admin-users',
    roles: ['admin'],
    keys: ['user status', 'user statuses', 'banned', 'ban user', 'user activity', 'manage users', 'roles', 'role'],
    title: 'User management',
    answer:
      'In User Management you can view every account, change roles (Player/Admin), and ban or unban users. A banned user keeps their data but can’t sign in. Roles control access: Admins see admin tools; Players see the casino experience.',
    to: ROUTES.ADMIN_USERS,
    dynamic: 'admin-users',
  },
  {
    id: 'admin-games',
    roles: ['admin'],
    keys: ['game setup', 'add game', 'configure game', 'game config', 'rtp configuration', 'manage games'],
    title: 'Game management',
    answer:
      'Game Management lets you add and configure games, assign providers, and review RTP settings. Keep RTP values accurate — they’re shown to players and affect trust and compliance.',
    to: ROUTES.ADMIN_GAMES,
  },
  {
    id: 'admin-challenges',
    roles: ['admin'],
    keys: ['create challenge', 'challenge creation', 'configure reward', 'challenge performance', 'manage challenges'],
    title: 'Challenge management',
    answer:
      'In Challenge Management you can create challenges, set the target objective and prize, and track participation. Clear objectives and meaningful prizes drive the best engagement.',
    to: ROUTES.ADMIN_CHALLENGES,
  },
  {
    id: 'admin-analytics',
    roles: ['admin'],
    keys: ['analytics', 'metrics', 'dashboard', 'summary', 'overview', 'platform activity', 'insights', 'registrations', 'active users'],
    title: 'Dashboard analytics',
    answer: 'Here’s a quick snapshot of your platform:',
    to: ROUTES.ADMIN,
    dynamic: 'admin-analytics',
  },
];

/* ───────────────────────── Quick actions & suggestions ───────────────────────── */

export const PLAYER_QUICK_ACTIONS = [
  'How do withdrawals work?',
  'What challenges are available?',
  'Recommend a game',
  'How do I verify my account?',
];

export const ADMIN_QUICK_ACTIONS = [
  'Show platform analytics',
  'Open User Management',
  'How do I create a challenge?',
  'Explain user statuses',
];

export const PLAYER_SUGGESTIONS = [
  'How do withdrawals work?',
  'Show active bonuses',
  'How do I deposit?',
  'Take me to Challenges',
  'Contact support',
];

export const ADMIN_SUGGESTIONS = [
  'Summarize platform activity',
  'Total active users',
  'Open Game Management',
  'How do challenges perform?',
];

export const WELCOME_BULLETS = [
  'Account Support',
  'Deposits & Withdrawals',
  'Games & RTP Information',
  'Challenges & Rewards',
  'Promotions & Bonuses',
  'Responsible Gaming',
  'Technical Issues',
  'Platform Navigation',
];
