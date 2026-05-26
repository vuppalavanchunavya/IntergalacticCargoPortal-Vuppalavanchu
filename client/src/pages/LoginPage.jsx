import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function LoginPage() {
  const navigate = useNavigate();
  const auth = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim()) return setError('Email is required.');
    if (!isValidEmail(email.trim())) return setError('Invalid email format.');
    if (!password) return setError('Password is required.');

    setLoading(true);
    try {
      const response = await api.post('/login', {
        email: email.trim(),
        password,
      });

      auth.login(response.data);
      const role = response.data?.user?.role;
      if (role === 'ADMIN') navigate('/dashboard/admin');
      else navigate('/dashboard/standard');
      toast.success('Logged in successfully.');
    } catch (err) {
      setError(err?.response?.data?.message ?? 'Login failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl items-center p-4">
      <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Log in
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Use your credentials to access your role-based dashboard.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Email
            </span>
            <input
              className="rounded border border-gray-300 bg-white p-2 text-gray-900 outline-none transition focus:border-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Password
            </span>
            <input
              className="rounded border border-gray-300 bg-white p-2 text-gray-900 outline-none transition focus:border-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>

          {error ? (
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          ) : null}

          <button
            className="mt-2 rounded bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Log in'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="text-sm text-purple-700 hover:underline dark:text-purple-300"
          >
            Need an account? Sign up.
          </button>
        </form>
      </div>
    </div>
  );
}

