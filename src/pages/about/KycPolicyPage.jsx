import LegalDocPage from '@/components/common/LegalDocPage.jsx';

const LAST_UPDATED = 'June 24, 2026';

const SECTIONS = [
  {
    id: 'overview',
    heading: '1. Overview',
    blocks: [
      {
        type: 'p',
        text: 'SUPREX operates a social casino platform where games are played for entertainment using virtual currencies. Even though no real-money wagering takes place, we apply Know Your Customer (KYC) checks to protect our community, prevent fraud, confirm eligibility, and meet our legal and regulatory obligations — particularly when sweepstakes prizes are redeemed.',
      },
      {
        type: 'note',
        text: 'KYC verification is typically required before you redeem sweepstakes prizes, request a payout, or when our systems flag activity that needs additional review.',
      },
    ],
  },
  {
    id: 'identity',
    heading: '2. Identity Verification Requirements',
    blocks: [
      { type: 'p', text: 'To verify your identity you may be asked to provide:' },
      {
        type: 'ul',
        items: [
          'Full legal name as it appears on your government-issued ID',
          'Date of birth',
          'Residential address',
          'A valid government-issued photo ID (passport, driver’s license, or national ID card)',
          'Proof of address dated within the last 90 days (utility bill or bank statement), where required',
        ],
      },
    ],
  },
  {
    id: 'documents',
    heading: '3. Document Verification Process',
    blocks: [
      {
        type: 'ol',
        items: [
          'Submit clear, full-colour images of the requested documents through your account settings.',
          'Our verification team reviews the documents for authenticity and legibility.',
          'We confirm that the details match the information on your SUPREX account.',
          'You receive an email and in-app notification confirming approval or requesting corrections.',
        ],
      },
      {
        type: 'p',
        text: 'Ensure all four corners of the document are visible, the image is not blurry, and the details are not obscured by glare or fingers.',
      },
    ],
  },
  {
    id: 'age',
    heading: '4. Age Verification',
    blocks: [
      {
        type: 'p',
        text: 'SUPREX is strictly for adults. You must be at least 18 years old (or the age of majority in your jurisdiction, whichever is higher) to hold an account. We verify age using your submitted identity documents and may decline or close any account that fails age verification.',
      },
    ],
  },
  {
    id: 'ownership',
    heading: '5. Account Ownership Verification',
    blocks: [
      {
        type: 'p',
        text: 'Accounts are personal and non-transferable. To confirm you are the rightful owner we may verify the email address and phone number on file, the payment instrument used for purchases, and, where necessary, request a selfie or short video matching your ID.',
      },
    ],
  },
  {
    id: 'timelines',
    heading: '6. Verification Timelines',
    blocks: [
      {
        type: 'ul',
        items: [
          'Most verifications are completed within 24–48 hours of submission.',
          'Complex cases or high-value redemptions may take up to 5 business days.',
          'You can check your verification status at any time in your account settings.',
        ],
      },
    ],
  },
  {
    id: 'rejection',
    heading: '7. Rejection Scenarios',
    blocks: [
      { type: 'p', text: 'A verification request may be rejected when:' },
      {
        type: 'ul',
        items: [
          'Documents are blurry, cropped, expired, or unreadable',
          'The name or date of birth does not match the account details',
          'The document appears altered or fraudulent',
          'Required proof of address is missing or out of date',
        ],
      },
      {
        type: 'p',
        text: 'If your submission is rejected, we will tell you why and invite you to re-submit corrected documents.',
      },
    ],
  },
  {
    id: 'privacy',
    heading: '8. Privacy & Security Measures',
    blocks: [
      {
        type: 'p',
        text: 'Verification data is encrypted in transit and at rest, access is restricted to authorized compliance personnel, and documents are retained only as long as required by law. We never sell your identity documents, and they are used solely for verification and compliance purposes.',
      },
    ],
  },
  {
    id: 'responsibilities',
    heading: '9. User Responsibilities',
    blocks: [
      {
        type: 'ul',
        items: [
          'Provide accurate, current, and truthful information',
          'Keep your account details up to date',
          'Maintain the confidentiality of your login credentials',
          'Use only your own identity and payment methods',
        ],
      },
    ],
  },
];

const FAQS = [
  {
    q: 'Why do I need to verify if SUPREX is a social casino?',
    a: 'Verification confirms your age and identity, protects your account from fraud, and is required before redeeming sweepstakes prizes in line with our legal obligations.',
  },
  {
    q: 'How long does verification take?',
    a: 'Most submissions are reviewed within 24–48 hours. High-value or complex cases may take up to 5 business days.',
  },
  {
    q: 'My documents were rejected — what now?',
    a: 'You’ll receive an explanation of the issue. Re-upload clear, valid, in-date documents whose details match your account and we’ll review again.',
  },
  {
    q: 'Is my personal data safe?',
    a: 'Yes. Documents are encrypted, access is limited to authorized compliance staff, and data is retained only as long as legally required.',
  },
];

export default function KycPolicyPage() {
  return (
    <LegalDocPage
      title="KYC Policy"
      subtitle="How SUPREX verifies identity and age to keep our social casino safe, fair, and compliant."
      description="SUPREX Know Your Customer (KYC) policy — identity and age verification requirements, document process, timelines, and how we protect your data."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      faqs={FAQS}
    />
  );
}
