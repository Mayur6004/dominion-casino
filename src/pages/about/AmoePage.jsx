import LegalDocPage from '@/components/common/LegalDocPage.jsx';

const LAST_UPDATED = 'June 24, 2026';

const SECTIONS = [
  {
    id: 'overview',
    heading: '1. Overview',
    blocks: [
      {
        type: 'p',
        text: 'SUPREX offers a sweepstakes promotion where Sweeps Coins can be used to play eligible games for a chance to redeem prizes. No purchase is necessary to participate. This Alternative Method of Entry (AMOE) page explains how to obtain sweepstakes entries for free.',
      },
      {
        type: 'note',
        text: 'No purchase or payment is necessary to enter or win. A purchase will not increase your chances of winning. Void where prohibited.',
      },
    ],
  },
  {
    id: 'rules',
    heading: '2. Sweepstakes Participation Rules',
    blocks: [
      {
        type: 'p',
        text: 'Sweeps Coins can be played on eligible games. When played, they may result in redeemable prizes subject to the minimum redemption thresholds, verification, and the full sweepstakes rules. Sweeps Coins themselves are not for sale and have no monetary value.',
      },
    ],
  },
  {
    id: 'eligibility',
    heading: '3. Eligibility Requirements',
    blocks: [
      {
        type: 'ul',
        items: [
          'You must be at least 18 years old, or the age of majority in your jurisdiction.',
          'You must be a legal resident of an eligible jurisdiction.',
          'You must hold a valid, verified SUPREX account.',
          'Employees of SUPREX and their immediate families are not eligible.',
        ],
      },
    ],
  },
  {
    id: 'methods',
    heading: '4. Alternative Entry Methods',
    blocks: [
      {
        type: 'p',
        text: 'In addition to receiving Sweeps Coins through standard promotions, you may request free Sweeps Coins by postal mail using the AMOE process described below. Both methods provide the same opportunity to participate.',
      },
    ],
  },
  {
    id: 'instructions',
    heading: '5. Entry Instructions (Postal AMOE)',
    blocks: [
      {
        type: 'p',
        text: 'To request free Sweeps Coins by mail, send a hand-written request including the required details:',
      },
      {
        type: 'ol',
        items: [
          'On a plain 3" × 5" card, hand-write your full name, address, email, and the date of birth associated with your account.',
          'Place the card in a plain #10 envelope.',
          'Hand-write the AMOE request and the legal mailing address on the envelope (available from support@suprex.com).',
          'Mail it with the correct postage. Each request must be mailed separately.',
        ],
      },
      {
        type: 'p',
        text: 'Valid requests are credited with the then-current promotional amount of Sweeps Coins to your verified account.',
      },
    ],
  },
  {
    id: 'limits',
    heading: '6. Entry Limits',
    blocks: [
      {
        type: 'ul',
        items: [
          'One Sweeps Coins request per outer envelope.',
          'Requests must be hand-written; mechanically reproduced requests are void.',
          'Daily and periodic limits may apply as stated in the full sweepstakes rules.',
          'Requests must come from the account holder and match account details.',
        ],
      },
    ],
  },
  {
    id: 'prizes',
    heading: '7. Prize Eligibility',
    blocks: [
      {
        type: 'p',
        text: 'Prizes may be redeemed once eligible Sweeps Coins reach the minimum redemption threshold and your account is fully verified. Prizes are subject to availability, applicable taxes, and the official sweepstakes rules. SUPREX reserves the right to substitute a prize of equal or greater value.',
      },
    ],
  },
  {
    id: 'verification',
    heading: '8. Verification Process',
    blocks: [
      {
        type: 'p',
        text: 'Before any prize is awarded, you must complete identity and age verification (see our KYC Policy). We may withhold redemption pending successful verification and may disqualify entries that breach these rules or the official sweepstakes rules.',
      },
    ],
  },
  {
    id: 'legal',
    heading: '9. Legal Disclosures',
    blocks: [
      {
        type: 'p',
        text: 'This promotion is governed by the official sweepstakes rules, which control in the event of any conflict with this summary. The sweepstakes is void where prohibited or restricted by law. SUPREX may modify, suspend, or terminate the sweepstakes in accordance with applicable law.',
      },
    ],
  },
];

const FAQS = [
  {
    q: 'Do I have to pay to enter the sweepstakes?',
    a: 'No. No purchase is necessary. You can request free Sweeps Coins by postal mail using the AMOE process, with the same chance to participate as any other method.',
  },
  {
    q: 'How many free requests can I submit?',
    a: 'One Sweeps Coins request per outer envelope, subject to the daily and periodic limits in the official sweepstakes rules. Requests must be hand-written.',
  },
  {
    q: 'When can I redeem a prize?',
    a: 'Once your eligible Sweeps Coins reach the minimum redemption threshold and your account is fully verified, subject to the official rules.',
  },
];

export default function AmoePage() {
  return (
    <LegalDocPage
      title="AMOE"
      subtitle="Alternative Method of Entry — how to participate in the SUPREX sweepstakes for free."
      description="SUPREX AMOE (Alternative Method of Entry) — free sweepstakes entry rules, eligibility, postal entry instructions, limits, prize eligibility, and legal disclosures."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      faqs={FAQS}
    />
  );
}
