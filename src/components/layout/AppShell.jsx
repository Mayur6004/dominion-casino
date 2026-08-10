import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';
import HomeHeader from './HomeHeader.jsx';
import Footer from './Footer.jsx';
import WalletModal from '@/components/features/wallet/WalletModal.jsx';
import AssistantWidget from '@/components/features/assistant/AssistantWidget.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { ROUTES } from '@/constants/routes.js';

export default function AppShell({ children }) {
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();
  const isHome = pathname === ROUTES.HOME;

  // Reset scroll to the top on route (pathname) changes so navigating from a
  // footer link doesn't land mid-page. Hash-only changes (in-page TOC anchors)
  // are unaffected because the pathname stays the same.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  // The minimal marketing header (Login/Register) is only for logged-out
  // visitors on Home. Once signed in, Home uses the full Header too, so the
  // profile, balance and wallet are shown everywhere.
  const ActiveHeader = isHome && !isAuthenticated ? HomeHeader : Header;

  return (
    <div className="flex min-h-screen w-full bg-bg">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <ActiveHeader />
        <main className="min-w-0 flex-1 px-4 md:px-6 lg:px-8 py-6">{children}</main>
        <Footer />
      </div>

      {/* Single wallet modal instance for the whole app */}
      <WalletModal />

      {/* SUPREX AI Assistant — floating chat widget */}
      <AssistantWidget />
    </div>
  );
}
