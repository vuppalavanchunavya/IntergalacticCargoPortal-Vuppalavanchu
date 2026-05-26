import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import LoadingSpinner from './LoadingSpinner.jsx';

export default function FileUpload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  function validateSelectedFile(selected) {
    if (!selected) return 'Manifest file is required.';

    const name = selected.name?.toLowerCase?.() ?? '';
    if (!name.endsWith('.txt')) return 'Only .txt files are allowed.';

    if (selected.size === 0) return 'Manifest file cannot be empty.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);

    const validationMessage = validateSelectedFile(file);
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    const formData = new FormData();
    formData.append('manifest', file);

    setLoading(true);
    try {
      const response = await api.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const { inserted, skipped } = response.data ?? {};
      const reasons = response.data?.reasons ?? response.data?.details ?? [];
      toast.success(
        `Upload complete. Inserted ${inserted ?? 0}, skipped ${skipped ?? 0}.`
      );
      setResult({ inserted: inserted ?? 0, skipped: skipped ?? 0, reasons });
      onUploaded?.();
      setFile(null);
    } catch (err) {
      const status = err?.response?.status;
      const message = err?.response?.data?.message;
      if (status === 403) return;
      if (message) toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        File Upload
      </h2>

      <form onSubmit={handleSubmit} className="mt-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            className="w-full cursor-pointer rounded border border-gray-300 bg-white p-2 text-sm text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            type="file"
            accept=".txt"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
          <button
            className="rounded bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? <LoadingSpinner label="Uploading" /> : 'File Upload'}
          </button>
        </div>

        {file ? (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Selected: <span className="font-medium">{file.name}</span>
          </p>
        ) : null}

        {error ? (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
        ) : null}

        {result ? (
          <div className="mt-4 rounded border border-gray-200 bg-gray-50 p-3 text-left dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Upload Summary
            </p>
            <div className="mt-1 text-sm text-gray-700 dark:text-gray-200">
              <div>Inserted: {result.inserted}</div>
              <div>Skipped: {result.skipped}</div>
            </div>
            {Array.isArray(result.reasons) && result.reasons.length > 0 ? (
              <ul className="mt-2 max-h-36 overflow-auto text-xs text-gray-700 dark:text-gray-200">
                {result.reasons.slice(0, 50).map((d, idx) => (
                  <li key={`${d?.cargoCode ?? 'unknown'}-${idx}`} className="py-0.5">
                    {d?.cargoCode ? `${d.cargoCode} ` : ''}
                    {d?.reason ?? 'skipped'}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </form>
    </div>
  );
}

