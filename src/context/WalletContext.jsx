import { createContext, useContext, useMemo, useState } from 'react';

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const [open, setOpen] = useState(false);

  const value = useMemo(
    () => ({
      open,
      openWallet: () => setOpen(true),
      closeWallet: () => setOpen(false),
    }),
    [open],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}
