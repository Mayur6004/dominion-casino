import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext.jsx';
import { ROUTES } from '@/constants/routes.js';

// Restricts a route to a specific role. Unauthenticated -> /login,
// authenticated-but-wrong-role -> home (no access to admin areas).
export default function RequireRole({ role, children }) {
  const { isAuthenticated, currentUser } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }
  if (currentUser?.role !== role) {
    return <Navigate to={ROUTES.HOME} replace />;
  }
  return children;
}
