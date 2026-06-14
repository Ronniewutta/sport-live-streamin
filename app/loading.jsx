export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-72 bg-zinc-800/50 rounded-lg animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="h-6 w-20 bg-zinc-800/50 rounded-full" />
              <div className="h-6 w-24 bg-zinc-800/50 rounded-full" />
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-zinc-800/50 rounded-full" />
                <div className="h-4 w-24 bg-zinc-800/50 rounded" />
              </div>
              <div className="shrink-0 flex flex-col items-center gap-1">
                <div className="h-8 w-16 bg-zinc-800/50 rounded" />
                <div className="h-3 w-12 bg-zinc-800/50 rounded" />
              </div>
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-zinc-800/50 rounded-full" />
                <div className="h-4 w-24 bg-zinc-800/50 rounded" />
              </div>
            </div>
            <div className="mt-4 h-10 w-full bg-zinc-800/50 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
