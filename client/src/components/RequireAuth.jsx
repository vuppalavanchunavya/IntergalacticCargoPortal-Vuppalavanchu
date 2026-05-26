import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RequireAuth({ role, children }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && user?.role !== role) {
    const redirectTo = user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/standard';
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}

