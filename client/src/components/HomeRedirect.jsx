import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function HomeRedirect() {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user?.role) {
    const redirectTo =
      user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/standard';
    return <Navigate to={redirectTo} replace />;
  }

  return <Navigate to="/login" replace />;
}
