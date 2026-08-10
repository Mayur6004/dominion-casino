  import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';
import { ROLES, DEFAULT_ROLE } from '@/constants/roles.js';

// NOTE: Demo-only auth. Stores users + plaintext passwords in localStorage.
// Replace with a real backend + hashed credentials before production use.

const USERS_KEY = 'suprex:users';
const CURRENT_USER_KEY = 'suprex:currentUser';

// Seeded so a fresh machine can always reach the admin panel.
// Demo credentials — change/remove before any real deployment.
const SEED_ADMIN = {
  email: 'admin@suprex.com',
  username: 'admin',
  password: 'admin123',
  role: ROLES.ADMIN,
  banned: false,
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage(USERS_KEY, []);
  const [currentUser, setCurrentUser] = useLocalStorage(CURRENT_USER_KEY, null);

  // One-time backfill of pre-existing records + seed a default admin if none exists.
  useEffect(() => {
    setUsers((prev) => {
      let changed = false;
      let next = prev.map((u) => {
        if (u.role === undefined || u.banned === undefined) {
          changed = true;
          return { ...u, role: u.role ?? DEFAULT_ROLE, banned: u.banned ?? false };
        }
        return u;
      });
      if (!next.some((u) => u.role === ROLES.ADMIN)) {
        changed = true;
        next = [...next, SEED_ADMIN];
      }
      return changed ? next : prev;
    });
  }, [setUsers]);

  const register = useCallback(
    ({ email, username, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const normalizedUsername = username.trim();

      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      if (users.some((u) => u.username.toLowerCase() === normalizedUsername.toLowerCase())) {
        return { ok: false, error: 'That username is already taken.' };
      }

      const newUser = {
        email: normalizedEmail,
        username: normalizedUsername,
        password,
        role: DEFAULT_ROLE,
        banned: false,
      };
      setUsers([...users, newUser]);
      setCurrentUser({ email: newUser.email, username: newUser.username, role: newUser.role });
      return { ok: true };
    },
    [users, setUsers, setCurrentUser],
  );

  const login = useCallback(
    ({ identifier, password }) => {
      const id = identifier.trim().toLowerCase();
      const user = users.find(
        (u) => u.email.toLowerCase() === id || u.username.toLowerCase() === id,
      );
      if (!user) return { ok: false, error: 'No account found for that email or username.' };
      if (user.password !== password) return { ok: false, error: 'Incorrect password.' };
      if (user.banned) return { ok: false, error: 'This account has been suspended.' };

      setCurrentUser({
        email: user.email,
        username: user.username,
        role: user.role ?? DEFAULT_ROLE,
      });
      return { ok: true };
    },
    [users, setCurrentUser],
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, [setCurrentUser]);

  // --- Admin user-management actions (operate on the users array) ---

  const setUserRole = useCallback(
    (email, role) => {
      const target = email.toLowerCase();
      setUsers((prev) =>
        prev.map((u) => (u.email.toLowerCase() === target ? { ...u, role } : u)),
      );
      // Keep the active session in sync if an admin edits their own role.
      setCurrentUser((prev) =>
        prev && prev.email.toLowerCase() === target ? { ...prev, role } : prev,
      );
    },
    [setUsers, setCurrentUser],
  );

  const setUserBanned = useCallback(
    (email, banned) => {
      const target = email.toLowerCase();
      setUsers((prev) =>
        prev.map((u) => (u.email.toLowerCase() === target ? { ...u, banned } : u)),
      );
    },
    [setUsers],
  );

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      isAdmin: currentUser?.role === ROLES.ADMIN,
      hasRole: (role) => currentUser?.role === role,
      users,
      register,
      login,
      logout,
      setUserRole,
      setUserBanned,
    }),
    [currentUser, users, register, login, logout, setUserRole, setUserBanned],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
