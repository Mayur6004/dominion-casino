import Modal from '@/components/ui/Modal.jsx';
import WalletPanel from './WalletPanel.jsx';
import { useWallet } from '@/context/WalletContext.jsx';

/**
 * Single wallet modal instance, mounted once at the app shell. Opening it is a
 * pure state toggle — no navigation, so the dashboard behind stays mounted and
 * its state is preserved.
 */
export default function WalletModal() {
  const { open, closeWallet } = useWallet();

  return (
    <Modal open={open} onClose={closeWallet} labelledBy="wallet-title" className="max-w-[622px]">
      <WalletPanel onClose={closeWallet} modal />
    </Modal>
  );
}
