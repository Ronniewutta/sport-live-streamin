import MatchGrid from '@/components/MatchGrid';
import { getMatches } from '@/lib/streamEngine';

export const revalidate = 10;

const OTHER_SPORTS = ['motorsport', 'rugby', 'hockey', 'cricket', 'mma', 'baseball', 'americanFootball'];

export default async function OthersPage() {
  let matches = [];
  try {
    const all = await getMatches();
    matches = all.filter(m => OTHER_SPORTS.includes(m.sport));
  } catch (e) {
    console.error('Failed to fetch matches:', e);
  }

  const liveCount = matches.filter((m: any) => m.status === 'live').length;

  const sportIcons: Record<string, string> = {
    motorsport: '🏎️',
    rugby: '🏉',
    hockey: '🏒',
    cricket: '🏏',
    mma: '🥊',
    baseball: '⚾',
    americanFootball: '🏈',
  };

  const sports = [...new Set(matches.map((m: any) => m.sport))];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
          Others <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Sports</span>
        </h1>
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <p>Motorsport, Rugby, Hockey, Cricket, MMA and more</p>
          {liveCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              {liveCount} Live
            </span>
          )}
        </div>
        {sports.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {sports.map((s: string) => (
              <span key={s} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-zinc-400">
                {sportIcons[s] || '🏅'} {s.charAt(0).toUpperCase() + s.slice(1)}
              </span>
            ))}
          </div>
        )}
      </div>

      <MatchGrid matches={matches} />
    </div>
  );
}
