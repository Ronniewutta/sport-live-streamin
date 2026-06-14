"use client";

export default function Error({ error, reset }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="text-4xl">⚠️</div>
      <h2 className="text-xl font-bold text-white">Something went wrong</h2>
      <p className="text-sm text-zinc-500 text-center max-w-md">
        {error?.message || 'Failed to load content. Please try again.'}
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-bold text-sm shadow-[0_0_12px_rgba(124,58,237,0.2)] hover:shadow-[0_0_18px_rgba(124,58,237,0.4)] active:scale-[0.98] transition-all"
      >
        Try Again
      </button>
    </div>
  );
}
