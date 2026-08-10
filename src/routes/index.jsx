import { Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home.jsx';
import ListPage from '@/pages/ListPage.jsx';
import ChallengesPage from '@/pages/ChallengesPage.jsx';
import ProvidersPage from '@/pages/ProvidersPage.jsx';
import AffiliatePage from '@/pages/AffiliatePage.jsx';
import BuyCoinsPage from '@/pages/BuyCoinsPage.jsx';
import VipPage from '@/pages/VipPage.jsx';
import WeeklyRacesPage from '@/pages/WeeklyRacesPage.jsx';
import WeeklyRacePage from '@/pages/WeeklyRacePage.jsx';
import LeaderboardPage from '@/pages/LeaderboardPage.jsx';
import ProfilePage from '@/pages/ProfilePage.jsx';
import SettingsPage from '@/pages/SettingsPage.jsx';
import LiveSupportPage from '@/pages/LiveSupportPage.jsx';
import HelpCenterPage from '@/pages/HelpCenterPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import OurStoryPage from '@/pages/about/OurStoryPage.jsx';
import PartnersPage from '@/pages/about/PartnersPage.jsx';
import KycPolicyPage from '@/pages/about/KycPolicyPage.jsx';
import AmlPolicyPage from '@/pages/about/AmlPolicyPage.jsx';
import TermsOfServicePage from '@/pages/about/TermsOfServicePage.jsx';
import ResponsibleGamingPage from '@/pages/about/ResponsibleGamingPage.jsx';
import AmoePage from '@/pages/about/AmoePage.jsx';
import FaqsPage from '@/pages/support/FaqsPage.jsx';
import AffiliatesPage from '@/pages/support/AffiliatesPage.jsx';
import PromotionsPage from '@/pages/casino/PromotionsPage.jsx';
import MusicPage from '@/pages/MusicPage.jsx';
import StubPage from '@/pages/StubPage.jsx';
import AdminDashboard from '@/pages/admin/AdminDashboard.jsx';
import AdminUsersPage from '@/pages/admin/AdminUsersPage.jsx';
import AdminGamesPage from '@/pages/admin/AdminGamesPage.jsx';
import AdminChallengesPage from '@/pages/admin/AdminChallengesPage.jsx';
import RequireRole from '@/components/auth/RequireRole.jsx';
import { ROLES } from '@/constants/roles.js';

const all = () => true;
const byGenre = (g) => (game) => game.genre === g;
const byTag = (t) => (game) => game.tags.includes(t);

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/recently-played"
        element={
          <ListPage
            title="Recently Played"
            subtitle="Pick up where you left off."
            filterFn={all}
          />
        }
      />
      <Route
        path="/trending"
        element={
          <ListPage
            title="Trending Games"
            subtitle="The hottest games on DOMINION this week."
            filterFn={byTag('trending')}
          />
        }
      />
      <Route
        path="/new-releases"
        element={
          <ListPage
            title="New Releases"
            subtitle="Fresh games just hit our shelves."
            filterFn={byTag('new-releases')}
          />
        }
      />
      <Route path="/music" element={<MusicPage />} />

      <Route
        path="/originals"
        element={
          <ListPage
            title="DOMINION Originals"
            subtitle="Games built in-house by Division 1 Studios."
            filterFn={byGenre('originals')}
          />
        }
      />
      <Route
        path="/slots"
        element={<ListPage title="Slots" subtitle="Spin to win." filterFn={byGenre('slots')} />}
      />
      <Route
        path="/live-casino"
        element={
          <ListPage
            title="Live Casino"
            subtitle="Real dealers, real time."
            filterFn={byGenre('live-casino')}
          />
        }
      />
      <Route
        path="/game-shows"
        element={
          <ListPage
            title="Game Shows"
            subtitle="Interactive shows hosted live."
            filterFn={byGenre('game-shows')}
          />
        }
      />
      <Route
        path="/blackjack"
        element={<ListPage title="Blackjack" filterFn={byGenre('blackjack')} />}
      />
      <Route
        path="/baccarat"
        element={<ListPage title="Baccarat" filterFn={byGenre('baccarat')} />}
      />
      <Route
        path="/roulette"
        element={<ListPage title="Roulette" filterFn={byGenre('roulette')} />}
      />

      <Route path="/weekly-races" element={<WeeklyRacesPage />} />
      <Route path="/weekly-race" element={<WeeklyRacePage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/challenges" element={<ChallengesPage />} />
      <Route path="/vip-rewards" element={<VipPage />} />
      <Route path="/affiliate" element={<AffiliatePage />} />
      <Route path="/buy-coins" element={<BuyCoinsPage />} />
      <Route path="/providers" element={<ProvidersPage />} />
      <Route path="/live-support" element={<LiveSupportPage />} />
      <Route path="/help-center" element={<HelpCenterPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about/our-story" element={<OurStoryPage />} />
      <Route path="/about/partners" element={<PartnersPage />} />
      <Route path="/about/kyc-policy" element={<KycPolicyPage />} />
      <Route path="/about/aml-policy" element={<AmlPolicyPage />} />
      <Route path="/about/terms" element={<TermsOfServicePage />} />
      <Route path="/about/responsible-gaming" element={<ResponsibleGamingPage />} />
      <Route path="/about/amoe" element={<AmoePage />} />

      <Route path="/faqs" element={<FaqsPage />} />
      <Route path="/support/affiliates" element={<AffiliatesPage />} />
      <Route path="/promotions" element={<PromotionsPage />} />

      <Route
        path="/profile"
        element={<ProfilePage />}
      />
      <Route
        path="/settings"
        element={<SettingsPage />}
      />

      <Route
        path="/admin"
        element={
          <RequireRole role={ROLES.ADMIN}>
            <AdminDashboard />
          </RequireRole>
        }
      />
      <Route
        path="/admin/users"
        element={
          <RequireRole role={ROLES.ADMIN}>
            <AdminUsersPage />
          </RequireRole>
        }
      />
      <Route
        path="/admin/games"
        element={
          <RequireRole role={ROLES.ADMIN}>
            <AdminGamesPage />
          </RequireRole>
        }
      />
      <Route
        path="/admin/challenges"
        element={
          <RequireRole role={ROLES.ADMIN}>
            <AdminChallengesPage />
          </RequireRole>
        }
      />
      <Route
        path="*"
        element={<StubPage title="Page not found" description="Let's get you back home." />}
      />
    </Routes>
  );
}
