'use client';

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-12">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-zinc-200 dark:border-zinc-800"></div>
        <div className="w-12 h-12 rounded-full border-4 border-t-indigo-600 border-r-transparent border-b-transparent border-l-transparent animate-spin absolute top-0 left-0"></div>
      </div>
    </div>
  );
}
