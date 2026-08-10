import LegalDocPage from '@/components/common/LegalDocPage.jsx';

const LAST_UPDATED = 'June 24, 2026';

const SECTIONS = [
  {
    id: 'acceptance',
    heading: '1. Acceptance of Terms',
    blocks: [
      {
        type: 'p',
        text: 'These Terms of Service (“Terms”) govern your access to and use of the SUPREX social casino platform, including all games, features, and content. By creating an account or using the platform, you agree to these Terms. If you do not agree, please do not use SUPREX.',
      },
      {
        type: 'note',
        text: 'SUPREX is a social gaming platform for entertainment. Games are played with virtual currencies and do not involve real-money wagering. Virtual currencies have no real-world cash value.',
      },
    ],
  },
  {
    id: 'eligibility',
    heading: '2. User Eligibility',
    blocks: [
      {
        type: 'ul',
        items: [
          'You must be at least 18 years old, or the age of majority in your jurisdiction.',
          'You must have the legal capacity to enter into these Terms.',
          'You must not be located in a jurisdiction where use of the platform is prohibited.',
          'You may hold only one account unless we expressly permit otherwise.',
        ],
      },
    ],
  },
  {
    id: 'registration',
    heading: '3. Account Registration',
    blocks: [
      {
        type: 'p',
        text: 'You agree to provide accurate, current, and complete information during registration and to keep it up to date. You are responsible for safeguarding your login credentials and for all activity that occurs under your account.',
      },
    ],
  },
  {
    id: 'conduct',
    heading: '4. User Conduct',
    blocks: [
      { type: 'p', text: 'When using SUPREX, you agree not to:' },
      {
        type: 'ul',
        items: [
          'Use bots, scripts, or automation to interact with the platform',
          'Exploit bugs, glitches, or errors for unfair advantage',
          'Harass, abuse, or harm other users or our staff',
          'Attempt to access accounts or data that are not yours',
          'Use the platform for any unlawful or fraudulent purpose',
        ],
      },
    ],
  },
  {
    id: 'usage',
    heading: '5. Platform Usage Rules',
    blocks: [
      {
        type: 'p',
        text: 'We grant you a limited, non-exclusive, non-transferable, revocable license to use the platform for personal, non-commercial entertainment. We may modify, suspend, or discontinue any part of the platform at any time without liability.',
      },
    ],
  },
  {
    id: 'ip',
    heading: '6. Intellectual Property Rights',
    blocks: [
      {
        type: 'p',
        text: 'All content on SUPREX — including software, game art, logos, trademarks, and text — is owned by SUPREX or its licensors and is protected by intellectual property laws. You may not copy, distribute, modify, or create derivative works without our prior written consent.',
      },
    ],
  },
  {
    id: 'promotions',
    heading: '7. Promotions & Rewards',
    blocks: [
      {
        type: 'p',
        text: 'Bonuses, challenges, sweepstakes, and other promotions are offered at our discretion and may be subject to additional terms. Virtual currencies and rewards have no cash value, are non-transferable, and may expire. We may amend or withdraw promotions, and we reserve the right to void rewards obtained through fraud or abuse.',
      },
    ],
  },
  {
    id: 'liability',
    heading: '8. Limitation of Liability',
    blocks: [
      {
        type: 'p',
        text: 'The platform is provided “as is” and “as available” without warranties of any kind. To the maximum extent permitted by law, SUPREX is not liable for any indirect, incidental, or consequential damages arising from your use of, or inability to use, the platform.',
      },
    ],
  },
  {
    id: 'termination',
    heading: '9. Account Suspension & Termination',
    blocks: [
      {
        type: 'p',
        text: 'We may suspend or terminate your account at our discretion, including for breach of these Terms, suspected fraud, or as required by law. You may close your account at any time by contacting support. Virtual currencies are forfeited on closure.',
      },
    ],
  },
  {
    id: 'disputes',
    heading: '10. Dispute Resolution',
    blocks: [
      {
        type: 'p',
        text: 'We encourage you to contact our support team first so we can resolve any issue informally. Where a dispute cannot be resolved, it will be handled in accordance with the governing law and dispute-resolution process stated in your account jurisdiction.',
      },
    ],
  },
  {
    id: 'updates',
    heading: '11. Updates to These Terms',
    blocks: [
      {
        type: 'p',
        text: 'We may update these Terms from time to time. Material changes will be communicated through the platform or by email. Your continued use of SUPREX after changes take effect constitutes acceptance of the revised Terms.',
      },
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalDocPage
      title="Terms of Service"
      subtitle="The rules and agreement governing your use of the SUPREX social casino platform."
      description="SUPREX Terms of Service — eligibility, account registration, user conduct, intellectual property, promotions, liability, and dispute resolution."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
    />
  );
}
