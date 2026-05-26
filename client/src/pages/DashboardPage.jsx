import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';
import CargoTable from '../components/CargoTable.jsx';
import FileUpload from '../components/FileUpload.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function DashboardPage() {
  const { user } = useAuth();
  const role = user?.role;

  const [cargo, setCargo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchCargo() {
    await Promise.resolve();
    setError('');
    setLoading(true);
    try {
      const response = await api.get('/cargo');
      setCargo(response.data?.cargo ?? []);
    } catch (err) {
      setError(err?.response?.data?.message ?? 'Failed to load cargo.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const run = async () => {
      await fetchCargo();
    };
    run();
  }, []);

  const isAdmin = role === 'ADMIN';

  return (
    <div className="mx-auto w-full max-w-6xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Intergalactic Cargo Portal
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Signed in as <span className="font-medium">{user?.email}</span> ({role})
          </p>
        </div>

        <button
          onClick={() => {
            window.localStorage.removeItem('token');
            window.localStorage.removeItem('user');
            window.location.href = '/login';
          }}
          className="rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
          type="button"
        >
          Logout
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="w-full lg:w-1/3">
          {isAdmin ? <FileUpload onUploaded={fetchCargo} /> : null}
        </div>

        <div className="w-full lg:w-2/3">
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Cargo
              </h2>
            </div>

            {loading ? (
              <div className="mt-4">
                <LoadingSpinner label="Loading cargo" />
              </div>
            ) : error ? (
              <p className="mt-4 text-sm text-red-600 dark:text-red-400">{error}</p>
            ) : cargo.length === 0 ? (
              <div className="mt-4 rounded border border-dashed border-gray-300 p-6 text-center text-gray-600 dark:border-gray-700 dark:text-gray-300">
                No cargo available.
              </div>
            ) : (
              <div className="mt-4">
                <CargoTable cargos={cargo} role={role} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

