import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios.js';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!name.trim()) return setError('Name is required.');
    if (!email.trim()) return setError('Email is required.');
    if (!isValidEmail(email.trim())) return setError('Invalid email format.');
    if (!password) return setError('Password is required.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');

    setLoading(true);
    try {
      await api.post('/signup', { name: name.trim(), email: email.trim(), password });
      toast.success('Signup successful. Please log in.');
      navigate('/login');
    } catch (err) {
      setError(err?.response?.data?.message ?? 'Signup failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl items-center p-4">
      <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Create Account
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Roles are assigned automatically based on your email domain.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Name
            </span>
            <input
              className="rounded border border-gray-300 bg-white p-2 text-gray-900 outline-none transition focus:border-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </label>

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
              autoComplete="new-password"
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
            {loading ? 'Creating...' : 'Sign up'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/login')}
            className="text-sm text-purple-700 hover:underline dark:text-purple-300"
          >
            Already have an account? Log in.
          </button>
        </form>
      </div>
    </div>
  );
}

