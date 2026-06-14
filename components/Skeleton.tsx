export function MatchCardSkeleton() {
  return (
    <div className="bg-white/5 dark:bg-zinc-900/80 border border-white/10 dark:border-zinc-800/60 rounded-2xl p-5 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 w-20 bg-zinc-700/50 rounded-full" />
        <div className="h-6 w-24 bg-zinc-700/50 rounded-full" />
      </div>
      <div className="flex items-center justify-between gap-4 py-3">
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="w-12 h-12 bg-zinc-700/50 rounded-full" />
          <div className="h-4 w-24 bg-zinc-700/50 rounded" />
        </div>
        <div className="shrink-0 flex flex-col items-center gap-1">
          <div className="h-8 w-16 bg-zinc-700/50 rounded" />
          <div className="h-3 w-12 bg-zinc-700/50 rounded" />
        </div>
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="w-12 h-12 bg-zinc-700/50 rounded-full" />
          <div className="h-4 w-24 bg-zinc-700/50 rounded" />
        </div>
      </div>
      <div className="mt-4 h-10 w-full bg-zinc-700/50 rounded-xl" />
    </div>
  );
}

export function LiveMatchSkeleton() {
  return (
    <div className="bg-white/5 dark:bg-zinc-900/80 border border-white/10 dark:border-zinc-800/60 rounded-xl p-3 animate-pulse">
      <div className="flex items-center justify-between gap-3">
        <div className="h-4 w-28 bg-zinc-700/50 rounded" />
        <div className="h-5 w-16 bg-zinc-700/50 rounded" />
        <div className="h-4 w-28 bg-zinc-700/50 rounded" />
      </div>
    </div>
  );
}
