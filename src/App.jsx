import { Routes, Route } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell.jsx';
import AppRoutes from '@/routes/index.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import RegisterPage from '@/pages/RegisterPage.jsx';
import ForgotPasswordPage from '@/pages/ForgotPasswordPage.jsx';
import { SidebarProvider } from '@/context/SidebarContext.jsx';
import { LibraryProvider } from '@/context/LibraryContext.jsx';
import { ToastProvider } from '@/context/ToastContext.jsx';
import { SearchProvider } from '@/context/SearchContext.jsx';
import { AuthProvider } from '@/context/AuthContext.jsx';
import { GameModeProvider } from '@/context/GameModeContext.jsx';
import { WalletProvider } from '@/context/WalletContext.jsx';
import { CatalogProvider } from '@/context/CatalogContext.jsx';
import { AssistantProvider } from '@/context/AssistantContext.jsx';
import RequireAuth from '@/components/auth/RequireAuth.jsx';

export default function App() {
  return (
    <AuthProvider>
      <GameModeProvider>
        <SidebarProvider>
          <LibraryProvider>
            <ToastProvider>
              <SearchProvider>
                <WalletProvider>
                <CatalogProvider>
                <AssistantProvider>
                <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route
                  path="/*"
                  element={
                    <RequireAuth>
                      <AppShell>
                        <AppRoutes />
                      </AppShell>
                    </RequireAuth>
                  }
                />
                </Routes>
                </AssistantProvider>
                </CatalogProvider>
                </WalletProvider>
              </SearchProvider>
            </ToastProvider>
          </LibraryProvider>
        </SidebarProvider>
      </GameModeProvider>
    </AuthProvider>
  );
}
