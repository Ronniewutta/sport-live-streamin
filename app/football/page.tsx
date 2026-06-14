import MatchGrid from '@/components/MatchGrid';
import { getMatches } from '@/lib/streamEngine';

export const revalidate = 10;

export default async function FootballPage() {
  let matches = [];
  try {
    const all = await getMatches();
    matches = all.filter(m => (m.sport || 'football') === 'football');
  } catch (e) {
    console.error('Failed to fetch matches:', e);
  }

  const liveCount = matches.filter((m: any) => m.status === 'live').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
          ⚽ Football <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Matches</span>
        </h1>
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <p>All football matches from top leagues worldwide</p>
          {liveCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              {liveCount} Live
            </span>
          )}
        </div>
      </div>

      <MatchGrid matches={matches} />
    </div>
  );
}
