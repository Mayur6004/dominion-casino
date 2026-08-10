import LegalDocPage from '@/components/common/LegalDocPage.jsx';

const LAST_UPDATED = 'June 24, 2026';

const SECTIONS = [
  {
    id: 'objectives',
    heading: '1. AML Compliance Objectives',
    blocks: [
      {
        type: 'p',
        text: 'SUPREX is committed to preventing money laundering, terrorist financing, and other financial crime across our social casino platform. This Anti-Money Laundering (AML) policy sets out the controls we use to detect, deter, and report suspicious activity.',
      },
      {
        type: 'ul',
        items: [
          'Maintain a risk-based AML program proportionate to our activities',
          'Verify customer identity (see our KYC Policy)',
          'Monitor account activity for unusual or suspicious behaviour',
          'Report suspicious activity to the relevant authorities where required',
          'Keep accurate records to support investigations and audits',
        ],
      },
    ],
  },
  {
    id: 'monitoring',
    heading: '2. Monitoring Procedures',
    blocks: [
      {
        type: 'p',
        text: 'We use automated and manual monitoring to identify behaviour that deviates from a customer’s expected activity. Alerts are reviewed by our compliance team, which may request additional information or documentation.',
      },
    ],
  },
  {
    id: 'transactions',
    heading: '3. Transaction Monitoring',
    blocks: [
      { type: 'p', text: 'Indicators we monitor include, but are not limited to:' },
      {
        type: 'ul',
        items: [
          'Rapid purchases followed by immediate redemption requests',
          'Use of multiple or mismatched payment methods',
          'Activity inconsistent with a customer’s profile or history',
          'Attempts to circumvent purchase or redemption limits',
          'Use of payment instruments not belonging to the account holder',
        ],
      },
    ],
  },
  {
    id: 'sar',
    heading: '4. Suspicious Activity Reporting',
    blocks: [
      {
        type: 'p',
        text: 'Where activity is reasonably suspected to involve money laundering or other financial crime, our compliance team escalates it internally and, where legally required, files a report with the appropriate regulator or financial intelligence unit.',
      },
      {
        type: 'note',
        text: 'By law, we may be prohibited from informing you (“tipping off”) when a suspicious activity report has been filed.',
      },
    ],
  },
  {
    id: 'risk',
    heading: '5. Risk Assessment Process',
    blocks: [
      {
        type: 'p',
        text: 'We apply a risk-based approach, assigning customers and transactions a risk rating based on factors such as geography, payment behaviour, account history, and redemption patterns. Higher-risk cases are subject to enhanced due diligence.',
      },
    ],
  },
  {
    id: 'regulatory',
    heading: '6. Regulatory Compliance Standards',
    blocks: [
      {
        type: 'p',
        text: 'Our AML program is designed to align with applicable laws and recognized industry standards in the jurisdictions where we operate. We review and update our controls regularly to reflect changes in regulation and emerging risks.',
      },
    ],
  },
  {
    id: 'obligations',
    heading: '7. User Obligations',
    blocks: [
      {
        type: 'ul',
        items: [
          'Use only your own funds and payment methods',
          'Provide accurate information and documentation when requested',
          'Do not use the platform to conceal or transfer illicit funds',
          'Cooperate with reasonable compliance and verification requests',
        ],
      },
    ],
  },
  {
    id: 'enforcement',
    heading: '8. Enforcement Actions',
    blocks: [
      { type: 'p', text: 'Where this policy is breached, SUPREX may, at its discretion:' },
      {
        type: 'ul',
        items: [
          'Request additional verification or documentation',
          'Apply limits, freeze, or suspend an account pending review',
          'Withhold or reverse redemptions linked to suspicious activity',
          'Permanently close an account and report it to the authorities',
        ],
      },
    ],
  },
];

const FAQS = [
  {
    q: 'Does AML apply to a social casino with no real-money betting?',
    a: 'Yes. Purchases of virtual currency and the redemption of sweepstakes prizes can present financial-crime risk, so we maintain a proportionate, risk-based AML program.',
  },
  {
    q: 'Why am I being asked for more documents?',
    a: 'Additional checks (enhanced due diligence) may be triggered by higher-risk activity or larger redemptions. Providing the requested information promptly helps resolve the review quickly.',
  },
  {
    q: 'Will you tell me if my account is reported?',
    a: 'In many cases the law prevents us from disclosing that a suspicious activity report has been filed.',
  },
];

export default function AmlPolicyPage() {
  return (
    <LegalDocPage
      title="AML Policy"
      subtitle="Our risk-based approach to preventing money laundering and financial crime on the SUPREX platform."
      description="SUPREX Anti-Money Laundering (AML) policy — monitoring, suspicious activity reporting, risk assessment, user obligations, and enforcement."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      faqs={FAQS}
    />
  );
}
