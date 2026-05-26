import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import RequireAuth from './components/RequireAuth.jsx';
import GuestRoute from './components/GuestRoute.jsx';
import HomeRedirect from './components/HomeRedirect.jsx';
import SignupPage from './pages/SignupPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

export default function App() {
  return (
    <div className="min-h-dvh bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />

      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route
          path="/signup"
          element={
            <GuestRoute>
              <SignupPage />
            </GuestRoute>
          }
        />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />

        <Route
          path="/dashboard/admin"
          element={
            <RequireAuth role="ADMIN">
              <DashboardPage />
            </RequireAuth>
          }
        />
        <Route
          path="/dashboard/standard"
          element={
            <RequireAuth role="STANDARD">
              <DashboardPage />
            </RequireAuth>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}
