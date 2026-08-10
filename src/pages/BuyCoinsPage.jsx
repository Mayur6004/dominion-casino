import { useNavigate } from 'react-router-dom';
import WalletPanel from '@/components/features/wallet/WalletPanel.jsx';

/**
 * Deep-link route for the wallet. Renders the shared WalletPanel as a normal
 * page inside AppShell — no duplicated dashboard background, no extra overlay.
 * The primary entry point is the wallet modal opened from the header.
 */
export default function BuyCoinsPage() {
  const navigate = useNavigate();
  return (
    <div className="py-6">
      <WalletPanel onClose={() => navigate(-1)} />
    </div>
  );
}
