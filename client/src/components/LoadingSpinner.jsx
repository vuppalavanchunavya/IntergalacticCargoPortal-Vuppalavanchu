export default function LoadingSpinner({ label = 'Loading' }) {
  return (
    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
      <span
        className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-transparent dark:border-gray-600 dark:border-t-transparent"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}

