import LegalDocPage from '@/components/common/LegalDocPage.jsx';

const LAST_UPDATED = 'June 24, 2026';

const SECTIONS = [
  {
    id: 'commitment',
    heading: '1. Our Commitment to Player Protection',
    blocks: [
      {
        type: 'p',
        text: 'SUPREX is built for fun. While our games are social and played with virtual currencies — not real-money wagering — we believe entertainment should always stay healthy. We are committed to promoting safe play and giving you the tools to stay in control.',
      },
    ],
  },
  {
    id: 'safe-practices',
    heading: '2. Safe Gaming Practices',
    blocks: [
      { type: 'p', text: 'A few simple habits help keep gaming enjoyable:' },
      {
        type: 'ul',
        items: [
          'Treat SUPREX as entertainment, not a way to make money',
          'Set time limits for your sessions and take regular breaks',
          'Only purchase virtual currency you can comfortably afford',
          'Never play to escape stress, boredom, or negative emotions',
          'Balance gaming with other activities you enjoy',
        ],
      },
    ],
  },
  {
    id: 'controls',
    heading: '3. Deposit & Spending Controls',
    blocks: [
      {
        type: 'p',
        text: 'You can manage your play directly from your account settings. Available controls include spending limits on virtual currency purchases, session reminders, and daily purchase caps.',
      },
      {
        type: 'note',
        text: 'SUPREX enforces a maximum purchase limit per day. You can request lower personal limits at any time from your settings.',
      },
    ],
  },
  {
    id: 'self-exclusion',
    heading: '4. Self-Exclusion Options',
    blocks: [
      {
        type: 'p',
        text: 'If you need a break, you can take a cooling-off period or self-exclude for a set duration. During self-exclusion you will not be able to access gameplay or make purchases, and we will do our best to exclude you from promotional communications.',
      },
      {
        type: 'ol',
        items: [
          'Open your account settings and choose Responsible Gaming.',
          'Select a cooling-off period or a self-exclusion duration.',
          'Confirm — your restriction takes effect immediately.',
          'Contact support if you need help setting this up.',
        ],
      },
    ],
  },
  {
    id: 'awareness',
    heading: '5. Gaming Addiction Awareness',
    blocks: [
      {
        type: 'p',
        text: 'Even social gaming can become a problem for some people. Being aware of how gaming fits into your life is the first step to keeping it healthy.',
      },
    ],
  },
  {
    id: 'warning-signs',
    heading: '6. Warning Signs of Problem Gaming',
    blocks: [
      { type: 'p', text: 'Consider taking a break or seeking support if you notice that you:' },
      {
        type: 'ul',
        items: [
          'Spend more time or money than you intended',
          'Feel anxious, irritable, or low when you are not playing',
          'Neglect work, studies, relationships, or responsibilities',
          'Chase losses or buy currency to recover a previous session',
          'Hide your gaming habits from friends or family',
        ],
      },
    ],
  },
  {
    id: 'support',
    heading: '7. Support Resources',
    blocks: [
      {
        type: 'p',
        text: 'If you or someone you know needs help, free and confidential support is available from organizations that specialize in problem gaming:',
      },
      {
        type: 'ul',
        items: [
          'GamCare — gamcare.org.uk',
          'Gamblers Anonymous — gamblersanonymous.org',
          'National Council on Problem Gambling — ncpgambling.org (1-800-522-4700)',
          'BeGambleAware — begambleaware.org',
        ],
      },
      {
        type: 'p',
        text: 'You can also reach our team at responsiblegaming@suprex.com for help with limits, cooling-off, or self-exclusion.',
      },
    ],
  },
  {
    id: 'age',
    heading: '8. Age Restrictions',
    blocks: [
      {
        type: 'p',
        text: 'SUPREX is strictly for adults aged 18 and over (or the age of majority in your jurisdiction). We verify age during registration and verification, and we take steps to prevent access by minors. If you believe a minor is using the platform, please contact us immediately.',
      },
    ],
  },
];

const FAQS = [
  {
    q: 'Can I set a limit on how much I spend?',
    a: 'Yes. You can set personal spending and session limits in your account settings under Responsible Gaming, in addition to the platform’s daily purchase cap.',
  },
  {
    q: 'How do I self-exclude?',
    a: 'Go to Settings → Responsible Gaming, choose a cooling-off or self-exclusion period, and confirm. The restriction applies immediately. Support can assist if needed.',
  },
  {
    q: 'Is SUPREX gambling?',
    a: 'No. SUPREX is a social casino played with virtual currencies for entertainment. There is no real-money wagering. We still promote healthy, balanced play.',
  },
];

export default function ResponsibleGamingPage() {
  return (
    <LegalDocPage
      title="Responsible Gaming"
      subtitle="Tools, guidance, and resources to help you keep play safe, balanced, and fun."
      description="SUPREX Responsible Gaming — safe play practices, spending controls, self-exclusion, warning signs, support resources, and age restrictions."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      faqs={FAQS}
    />
  );
}
